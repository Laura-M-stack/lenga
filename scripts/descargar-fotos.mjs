// Descarga las fotos de Unsplash que usa el sitio y las guarda en site/img/,
// para servirlas desde el propio repo en vez de pedirlas a images.unsplash.com.
// Uso: node scripts/descargar-fotos.mjs   (una sola vez, y de nuevo si cambia una foto en datos.js)
import { mkdir, writeFile, access } from 'node:fs/promises';
import { CABANAS, FOTOS } from '../site/js/datos.js';
import { nombreFoto, TAMANIOS } from '../site/js/fotos.js';

const destino = new URL('../site/img/', import.meta.url);
await mkdir(destino, { recursive: true });

const pedidos = [
  ...CABANAS.flatMap((c) => TAMANIOS.cabana.map(([w, h]) => [c.foto, w, h])),
  ...Object.values(FOTOS).flatMap((id) => TAMANIOS.fondo.map(([w, h]) => [id, w, h])),
];

for (const [id, w, h] of pedidos) {
  const archivo = new URL(nombreFoto(id, w, h), destino);
  try {
    await access(archivo);
    console.log('ya estaba', nombreFoto(id, w, h));
    continue;
  } catch {}
  const url = `https://images.unsplash.com/photo-${id}?w=${w}&h=${h}&fit=crop&q=75&fm=jpg`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`No se pudo bajar ${url} (${res.status})`);
  await writeFile(archivo, Buffer.from(await res.arrayBuffer()));
  console.log('ok', nombreFoto(id, w, h));
}
