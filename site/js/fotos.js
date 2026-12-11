// Las fotos se sirven desde site/img/ (las baja scripts/descargar-fotos.mjs).
export const TAMANIOS = {
  cabana: [[900, 650], [1800, 1300]],
  fondo: [[1800, 1000]],
};

export const nombreFoto = (id, w, h) => `${id}-${w}x${h}.jpg`;

export const urlFoto = (id, w, h) => `img/${nombreFoto(id, w, h)}`;
