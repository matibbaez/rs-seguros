// Convierte los logos de src/assets/companias/originales/ a blanco monocromo
// con fondo transparente. Todo lo blanco (fondo o calado interno) pasa a ser
// transparente, así las letras de ATM o la M de Mercantil no se pierden.
// Uso: node scripts/preparar-companias.mjs
import { readdir } from 'node:fs/promises';
import { parse } from 'node:path';
import sharp from 'sharp';

const base = 'src/assets/companias';
const mezcla = (x, a, b) => Math.max(0, Math.min(1, (x - a) / (b - a)));

// Logos de dos tonos: el tono claro queda como blanco más tenue.
const tono = {
  'mercantil-andina': (r, g, b) => 1 - 0.6 * mezcla(g - r, 60, 140), // barra celeste
  providencia: (r) => 1 - 0.35 * mezcla(r, 60, 100), // azul claro del isotipo
};

for (const archivo of await readdir(`${base}/originales`)) {
  const { name } = parse(archivo);
  const { data, info } = await sharp(`${base}/originales/${archivo}`).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  for (let i = 0; i < data.length; i += 4) {
    const [r, g, b, a] = data.subarray(i, i + 4);
    const tinta = mezcla(246 - Math.min(r, g, b), 0, 120);
    data[i + 3] = Math.round(a * tinta * (tono[name]?.(r, g, b) ?? 1));
    data[i] = data[i + 1] = data[i + 2] = 255;
  }
  const limpio = await sharp(data, { raw: info }).png().toBuffer();
  // El recorte se calcula sobre el canal alfa: el color ya es todo blanco.
  const alfa = await sharp(limpio).extractChannel(3).png().toBuffer();
  const { info: caja } = await sharp(alfa).trim({ background: '#000', threshold: 20 }).toBuffer({ resolveWithObject: true });
  const salida = await sharp(limpio)
    .extract({ left: -caja.trimOffsetLeft, top: -caja.trimOffsetTop, width: caja.width, height: caja.height })
    .resize({ width: 560, withoutEnlargement: true })
    .png({ compressionLevel: 9 }).toFile(`${base}/${name}.png`);
  console.log(name, `${salida.width}x${salida.height}`, `${Math.round(salida.size / 1024)} KB`);
}
