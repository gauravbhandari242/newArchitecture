import fs from 'fs';
import https from 'https';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const images = [
  {
    // Data center / server room engineer working on server rack
    url: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1000&q=80',
    dest: 'public/img/server-rack.jpg'
  },
  {
    // Modern executive telepresence / wood conference room
    url: 'https://images.unsplash.com/photo-1517502884422-41eaead166d4?auto=format&fit=crop&w=1000&q=80',
    dest: 'public/img/telepresence.jpg'
  },
  {
    // Industrial drone technician / engineer with drone
    url: 'https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&w=1000&q=80',
    dest: 'public/img/drone-maintenance.jpg'
  }
];

function download(url, dest) {
  return new Promise((resolve, reject) => {
    const fullPath = path.resolve(__dirname, '..', dest);
    const file = fs.createWriteStream(fullPath);
    https.get(url, (response) => {
      if (response.statusCode === 301 || response.statusCode === 302) {
        return download(response.headers.location, dest).then(resolve).catch(reject);
      }
      if (response.statusCode !== 200) {
        return reject(new Error(`Failed to download ${url}: ${response.statusCode}`));
      }
      response.pipe(file);
      file.on('finish', () => {
        file.close(() => resolve(fullPath));
      });
    }).on('error', (err) => {
      fs.unlink(fullPath, () => {});
      reject(err);
    });
  });
}

async function main() {
  for (const img of images) {
    try {
      await download(img.url, img.dest);
      console.log(`Downloaded ${img.dest} successfully.`);
    } catch (err) {
      console.error(`Error downloading ${img.dest}:`, err.message);
    }
  }
}

main();
