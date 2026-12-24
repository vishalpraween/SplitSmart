// Copies web/ to www/ and bundles libraries inside the app so it opens even without internet.
// If a library file can't be found, the app keeps using its online (CDN) copy instead.
const fs = require('fs');
fs.rmSync('www', { recursive: true, force: true });
fs.mkdirSync('www/vendor', { recursive: true });
let html = fs.readFileSync('web/index.html', 'utf8');
function vend(name, candidates, cdnUrl) {
  for (const c of candidates) {
    if (fs.existsSync(c)) {
      fs.copyFileSync(c, 'www/vendor/' + name);
      if (!html.includes(cdnUrl)) { console.log('CDN tag not found for', name); return; }
      html = html.replace(cdnUrl, 'vendor/' + name);
      console.log('bundled', name); return;
    }
  }
  console.log('kept online copy of', name);
}
const G = 'https://www.gstatic.com/firebasejs/10.12.2/';
vend('firebase-app-compat.js', ['node_modules/firebase/firebase-app-compat.js'], G + 'firebase-app-compat.js');
vend('firebase-auth-compat.js', ['node_modules/firebase/firebase-auth-compat.js'], G + 'firebase-auth-compat.js');
vend('firebase-firestore-compat.js', ['node_modules/firebase/firebase-firestore-compat.js'], G + 'firebase-firestore-compat.js');
vend('xlsx.full.min.js', ['node_modules/xlsx/dist/xlsx.full.min.js'], 'https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js');
vend('qrcode.js', ['node_modules/qrcode-generator/qrcode.js'], 'https://cdnjs.cloudflare.com/ajax/libs/qrcode-generator/1.4.4/qrcode.min.js');
fs.writeFileSync('www/index.html', html);
console.log('www/ ready');
