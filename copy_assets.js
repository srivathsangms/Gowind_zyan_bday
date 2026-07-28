const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, 'raw_assets');
const imgDestDir = path.join(__dirname, 'public', 'images');
const audioDestDir = path.join(__dirname, 'public', 'audio');

if (!fs.existsSync(imgDestDir)) fs.mkdirSync(imgDestDir, { recursive: true });
if (!fs.existsSync(audioDestDir)) fs.mkdirSync(audioDestDir, { recursive: true });

const files = fs.readdirSync(srcDir);

let photoIndex = 1;
files.forEach((file) => {
  const srcPath = path.join(srcDir, file);
  if (file.endsWith('.mp3')) {
    fs.copyFileSync(srcPath, path.join(audioDestDir, 'bgm.mp3'));
    console.log('Copied audio -> bgm.mp3');
  } else if (file.endsWith('.jpeg') || file.endsWith('.jpg')) {
    const destName = `photo${photoIndex}.jpg`;
    fs.copyFileSync(srcPath, path.join(imgDestDir, destName));
    console.log(`Copied ${file} -> ${destName}`);
    photoIndex++;
  }
});
console.log('Asset copy complete!');
