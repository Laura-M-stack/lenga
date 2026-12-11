import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { CABANAS, FOTOS } from '../site/js/datos.js';
import { urlFoto, TAMANIOS } from '../site/js/fotos.js';

test('las fotos se sirven desde el propio sitio, no desde un CDN externo', () => {
  assert.equal(urlFoto('abc', 900, 650), 'img/abc-900x650.jpg');
  assert.doesNotMatch(urlFoto('abc', 900, 650), /^https?:/);
});

test('cada foto que usa el sitio existe en site/img', () => {
  const faltan = [
    ...CABANAS.flatMap((c) => TAMANIOS.cabana.map(([w, h]) => urlFoto(c.foto, w, h))),
    ...Object.values(FOTOS).flatMap((id) => TAMANIOS.fondo.map(([w, h]) => urlFoto(id, w, h))),
  ].filter((ruta) => !existsSync(new URL(`../site/${ruta}`, import.meta.url)));
  assert.deepEqual(faltan, [], 'Faltan fotos: corré node scripts/descargar-fotos.mjs');
});
