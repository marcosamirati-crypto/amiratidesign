// Gera o app estático de marcosamirati.com/falelibras em ../public/falelibras
import { build } from 'esbuild';
import { mkdirSync, readFileSync, writeFileSync, copyFileSync } from 'fs';
import { createHash } from 'crypto';

const OUT = '../public/falelibras';
mkdirSync(OUT + '/revisao', { recursive: true });
mkdirSync(OUT + '/comunidade', { recursive: true });
const common = { bundle: true, format: 'iife', target: ['es2020', 'safari15'], minify: true, legalComments: 'none', loader: { '.json': 'json' } };
await build({ ...common, entryPoints: ['src/main.js'], outfile: OUT + '/app.js' });
await build({ ...common, entryPoints: ['src/revisao.js'], outfile: OUT + '/revisao/app.js' });
await build({ ...common, entryPoints: ['src/comunidade.js'], outfile: OUT + '/comunidade/app.js' });
copyFileSync('src/app.css', OUT + '/app.css');
copyFileSync('src/comunidade.css', OUT + '/comunidade/app.css');
copyFileSync('src/revisao.css', OUT + '/revisao/app.css');
copyFileSync('data/sinais.json', OUT + '/sinais.json');
const v = createHash('sha1')
  .update(readFileSync(OUT + '/app.js')).update(readFileSync(OUT + '/app.css'))
  .update(readFileSync(OUT + '/revisao/app.js')).update(readFileSync(OUT + '/revisao/app.css'))
  .update(readFileSync(OUT + '/comunidade/app.js')).update(readFileSync(OUT + '/comunidade/app.css'))
  .digest('hex').slice(0, 10);
writeFileSync(OUT + '/index.html', readFileSync('src/index.html', 'utf8').replaceAll('__V__', v));
writeFileSync(OUT + '/revisao/index.html', readFileSync('src/revisao.html', 'utf8').replaceAll('__V__', v));
writeFileSync(OUT + '/comunidade/index.html', readFileSync('src/comunidade.html', 'utf8').replaceAll('__V__', v));
console.log('fale libras: build', v);
