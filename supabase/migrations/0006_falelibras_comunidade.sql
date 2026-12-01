-- ───────── Fale Libras: sinais sugeridos pelo público (/falelibras/comunidade) ─────────
-- Qualquer pessoa ensina um sinal (entrevistada pelo agente) e qualquer pessoa concorda ou discorda.
-- Sem login. Não guarda IP nem e-mail: o voto usa um identificador aleatório criado no aparelho.
-- Escrita só pelas funções abaixo (validam tamanho e formato); leitura pública só do que está publicado.

create table if not exists public.libras_sugestoes (
  id          uuid primary key default gen_random_uuid(),
  created_at  timestamptz not null default now(),
  palavra     text not null check (char_length(palavra) between 1 and 60),
  glosa       text not null check (char_length(glosa) between 1 and 60),
  ficha       jsonb not null,                       -- configuração, local, movimento, orientação, expressão, analogia, mãos, variação
  passos      jsonb not null default '[]'::jsonb,   -- aproximação para as mãos 3D: [{shape, rx, ry, rz, move, ms}]
  parecer     jsonb,                                -- parecer público do agente: {veredito, texto, duvidas[]}
  perfil      text not null check (perfil in ('surda', 'interprete', 'estudante', 'ouvinte', 'outro')),
  autor       text check (char_length(autor) <= 40),
  status      text not null default 'publica' check (status in ('publica', 'oculta'))
);
create index if not exists libras_sugestoes_palavra_idx on public.libras_sugestoes (palavra);
create index if not exists libras_sugestoes_created_idx on public.libras_sugestoes (created_at desc);

create table if not exists public.libras_votos (
  sugestao_id uuid not null references public.libras_sugestoes (id) on delete cascade,
  votante     text not null check (char_length(votante) between 16 and 64),
  valor       smallint not null check (valor in (-1, 1)),
  perfil      text not null check (perfil in ('surda', 'interprete', 'estudante', 'ouvinte', 'outro')),
  created_at  timestamptz not null default now(),
  primary key (sugestao_id, votante)
);

alter table public.libras_sugestoes enable row level security;
alter table public.libras_votos enable row level security;

-- leitura pública só do que está publicado; o dono (logado no /admin) vê tudo e pode ocultar
drop policy if exists "libras_sugestoes_public_read" on public.libras_sugestoes;
create policy "libras_sugestoes_public_read" on public.libras_sugestoes
  for select to anon, authenticated using (status = 'publica' or auth.role() = 'authenticated');
drop policy if exists "libras_sugestoes_admin_update" on public.libras_sugestoes;
create policy "libras_sugestoes_admin_update" on public.libras_sugestoes
  for update to authenticated using (true) with check (true);
-- votos individuais não são públicos; só as contagens (função abaixo)

-- Lista com contagens de votos por perfil.
create or replace function public.libras_lista(p_palavra text default null, p_limite integer default 200)
returns table (
  id uuid, created_at timestamptz, palavra text, glosa text, ficha jsonb, passos jsonb, parecer jsonb,
  perfil text, autor text, concordo integer, discordo integer, concordo_surdas integer, discordo_surdas integer,
  concordo_interpretes integer, discordo_interpretes integer
)
language sql stable security definer set search_path = public
as $$
  select s.id, s.created_at, s.palavra, s.glosa, s.ficha, s.passos, s.parecer, s.perfil, s.autor,
    count(*) filter (where v.valor = 1)::int,
    count(*) filter (where v.valor = -1)::int,
    count(*) filter (where v.valor = 1 and v.perfil = 'surda')::int,
    count(*) filter (where v.valor = -1 and v.perfil = 'surda')::int,
    count(*) filter (where v.valor = 1 and v.perfil = 'interprete')::int,
    count(*) filter (where v.valor = -1 and v.perfil = 'interprete')::int
  from public.libras_sugestoes s
  left join public.libras_votos v on v.sugestao_id = s.id
  where s.status = 'publica' and (p_palavra is null or s.palavra = lower(p_palavra))
  group by s.id
  order by s.created_at desc
  limit least(greatest(p_limite, 1), 500);
$$;

create or replace function public.libras_sugerir(
  p_palavra text, p_glosa text, p_ficha jsonb, p_passos jsonb, p_parecer jsonb, p_perfil text, p_autor text
) returns uuid
language plpgsql security definer set search_path = public
as $$
declare new_id uuid;
begin
  if jsonb_typeof(p_ficha) <> 'object' or octet_length(p_ficha::text) > 6000 then raise exception 'ficha inválida'; end if;
  if jsonb_typeof(p_passos) <> 'array' or jsonb_array_length(p_passos) > 8 or octet_length(p_passos::text) > 3000 then raise exception 'passos inválidos'; end if;
  if p_parecer is not null and octet_length(p_parecer::text) > 4000 then raise exception 'parecer inválido'; end if;
  insert into public.libras_sugestoes (palavra, glosa, ficha, passos, parecer, perfil, autor)
  values (lower(trim(p_palavra)), upper(trim(p_glosa)), p_ficha, p_passos, p_parecer, p_perfil, nullif(trim(p_autor), ''))
  returning id into new_id;
  return new_id;
end;
$$;

-- Um voto por aparelho por sugestão; votar de novo troca o voto; valor 0 retira.
create or replace function public.libras_votar(p_sugestao uuid, p_votante text, p_valor smallint, p_perfil text)
returns void
language plpgsql security definer set search_path = public
as $$
begin
  if not exists (select 1 from public.libras_sugestoes where id = p_sugestao and status = 'publica') then raise exception 'sugestão não encontrada'; end if;
  if p_valor = 0 then
    delete from public.libras_votos where sugestao_id = p_sugestao and votante = p_votante;
  else
    insert into public.libras_votos (sugestao_id, votante, valor, perfil) values (p_sugestao, p_votante, p_valor, p_perfil)
    on conflict (sugestao_id, votante) do update set valor = excluded.valor, perfil = excluded.perfil, created_at = now();
  end if;
end;
$$;

revoke all on function public.libras_lista(text, integer) from public;
revoke all on function public.libras_sugerir(text, text, jsonb, jsonb, jsonb, text, text) from public;
revoke all on function public.libras_votar(uuid, text, smallint, text) from public;
grant execute on function public.libras_lista(text, integer) to anon, authenticated;
grant execute on function public.libras_sugerir(text, text, jsonb, jsonb, jsonb, text, text) to anon, authenticated;
grant execute on function public.libras_votar(uuid, text, smallint, text) to anon, authenticated;
