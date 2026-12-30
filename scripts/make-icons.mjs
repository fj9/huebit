// Renders public/favicon.svg to the PNG icons the manifest and iOS need.
// Keep the art inside the central 80% so the maskable icon isn't clipped.
import sharp from 'sharp';
const sizes = { 'icon-192.png': 192, 'icon-512.png': 512, 'apple-touch-icon.png': 180 };
for (const [file, size] of Object.entries(sizes)) {
  await sharp('public/favicon.svg', { density: 384 }).resize(size, size).png().toFile(`public/${file}`);
  console.log('wrote public/' + file);
}
