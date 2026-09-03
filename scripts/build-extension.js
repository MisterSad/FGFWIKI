import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import sharp from 'sharp';
import { execSync } from 'child_process';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');

const EXTENSION_SRC = path.join(ROOT, 'extension');
const DIST_EXTENSION = path.join(ROOT, 'dist-extension');
const SOURCE_ICON = path.join(ROOT, 'public/icon-512.png');
const ICONS_DIR = path.join(EXTENSION_SRC, 'icons');

async function build() {
    console.log('🚀 Building FGF Wiki Chrome & Firefox Extensions...');

    // 1. Ensure directories exist
    if (!fs.existsSync(ICONS_DIR)) {
        fs.mkdirSync(ICONS_DIR, { recursive: true });
    }
    if (fs.existsSync(DIST_EXTENSION)) {
        fs.rmSync(DIST_EXTENSION, { recursive: true, force: true });
    }
    fs.mkdirSync(DIST_EXTENSION, { recursive: true });

    // 2. Generate crisp extension icons using sharp
    const sizes = [16, 32, 48, 128];
    for (const size of sizes) {
        const dest = path.join(ICONS_DIR, `icon-${size}.png`);
        await sharp(SOURCE_ICON)
            .resize(size, size, { fit: 'contain', background: { r: 11, g: 14, b: 20, alpha: 1 } })
            .png()
            .toFile(dest);
        console.log(`✓ Generated icon: icons/icon-${size}.png`);
    }

    // 3. Build Chrome package
    const chromeDir = path.join(DIST_EXTENSION, 'chrome');
    fs.mkdirSync(chromeDir, { recursive: true });
    fs.cpSync(EXTENSION_SRC, chromeDir, { recursive: true });

    const chromeZip = path.join(DIST_EXTENSION, 'fgf-wiki-chrome.zip');
    execSync(`cd "${chromeDir}" && zip -r "${chromeZip}" .`, { stdio: 'inherit' });
    console.log(`✓ Created Chrome package: dist-extension/fgf-wiki-chrome.zip`);

    // 4. Build Firefox package (with gecko metadata and background script adapter)
    const firefoxDir = path.join(DIST_EXTENSION, 'firefox');
    fs.mkdirSync(firefoxDir, { recursive: true });
    fs.cpSync(EXTENSION_SRC, firefoxDir, { recursive: true });

    const ffManifestPath = path.join(firefoxDir, 'manifest.json');
    const manifest = JSON.parse(fs.readFileSync(ffManifestPath, 'utf8'));

    manifest.browser_specific_settings = {
        gecko: {
            id: "companion@fgfwiki.com",
            strict_min_version: "109.0"
        }
    };
    manifest.background = {
        scripts: ["background.js"]
    };

    fs.writeFileSync(ffManifestPath, JSON.stringify(manifest, null, 2), 'utf8');

    const firefoxZip = path.join(DIST_EXTENSION, 'fgf-wiki-firefox.zip');
    execSync(`cd "${firefoxDir}" && zip -r "${firefoxZip}" .`, { stdio: 'inherit' });
    console.log(`✓ Created Firefox package: dist-extension/fgf-wiki-firefox.zip`);

    // 5. Expose downloadable packages in public/downloads
    const publicDownloadsDir = path.join(ROOT, 'public/downloads');
    if (!fs.existsSync(publicDownloadsDir)) {
        fs.mkdirSync(publicDownloadsDir, { recursive: true });
    }
    fs.copyFileSync(chromeZip, path.join(publicDownloadsDir, 'fgf-wiki-chrome.zip'));
    fs.copyFileSync(firefoxZip, path.join(publicDownloadsDir, 'fgf-wiki-firefox.zip'));
    console.log(`✓ Copied packages to public/downloads/ for direct website downloads.`);

    console.log('🎉 Extension build completed successfully!');
}

build().catch((err) => {
    console.error('❌ Build failed:', err);
    process.exit(1);
});
