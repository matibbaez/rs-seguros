// Genera las versiones web del logo a partir de src/assets/logo-original.png:
// saca el fondo blanco (con bordes suaves), recorta y crea los favicons.
// Uso: node scripts/preparar-logo.mjs
import sharp from 'sharp';

const { data, info } = await sharp('src/assets/logo-original.png')
  .ensureAlpha().raw().toBuffer({ resolveWithObject: true });

for (let i = 0; i < data.length; i += 4) {
  const min = Math.min(data[i], data[i + 1], data[i + 2]);
  const a = Math.max(0, Math.min(1, (246 - min) / 22));
  if (a > 0 && a < 1) {
    for (let c = 0; c < 3; c++) {
      data[i + c] = Math.max(0, Math.min(255, (data[i + c] - 255 * (1 - a)) / a));
    }
  }
  data[i + 3] = Math.round(a * data[i + 3]);
}

const limpio = await sharp(data, { raw: info }).png().toBuffer();
const logo = await sharp(limpio).trim({ threshold: 8 }).png({ compressionLevel: 9 }).toBuffer();
await sharp(logo).toFile('src/assets/logo.png');

// Favicon: solo las letras RS, legibles en tamaños chicos.
const k = info.width / 1256;
const letras = await sharp(limpio)
  .extract({ left: Math.round(70 * k), top: Math.round(366 * k), width: Math.round(1076 * k), height: Math.round(326 * k) })
  .toBuffer();
const icono = (lado, margen, fondo) => sharp(letras)
  .resize(lado - margen * 2, lado - margen * 2, { fit: 'contain', background: '#0000' })
  .extend({ top: margen, bottom: margen, left: margen, right: margen, background: '#0000' })
  .flatten(fondo ? { background: fondo } : false).png();
await icono(96, 2).toFile('public/favicon.png');
await icono(180, 16, '#ffffff').toFile('public/apple-touch-icon.png');

// Imagen para compartir (WhatsApp, redes).
const og = await sharp(logo).resize({ height: 470 }).toBuffer();
await sharp({ create: { width: 1200, height: 630, channels: 3, background: '#F8FAFC' } })
  .composite([{ input: og }]).png().toFile('public/og.png');
console.log('Logo:', await sharp(logo).metadata().then((m) => `${m.width}x${m.height}`));
