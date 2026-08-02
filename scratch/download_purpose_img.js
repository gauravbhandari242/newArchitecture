import fs from 'fs';
import https from 'https';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const url = 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80';
const dest = 'public/img/purpose-design.jpg';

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

download(url, dest)
  .then(() => console.log('Downloaded purpose-design.jpg successfully'))
  .catch(err => console.error('Error:', err.message));
