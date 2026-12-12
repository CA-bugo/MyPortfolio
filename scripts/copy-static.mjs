import { cpSync } from 'node:fs';
for (const path of ['assets', 'vendor', 'content.js', 'ride.html', 'adventure.html', 'simple.html', 'app.js', 'world.js', 'simple.js', 'style.css', 'simple.css', 'paddock.css']) {
  cpSync(path, `dist/${path}`, { recursive: true });
}
console.log('Copied portfolio assets and original experiences to dist.');
