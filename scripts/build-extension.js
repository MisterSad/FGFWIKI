import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import zlib from 'zlib';
import sharp from 'sharp';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');

const EXTENSION_SRC = path.join(ROOT, 'extension');
const DIST_EXTENSION = path.join(ROOT, 'dist-extension');
const SOURCE_ICON = path.join(ROOT, 'public/icon-512.png');
const ICONS_DIR = path.join(EXTENSION_SRC, 'icons');

/**
 * Collect all files recursively in a directory.
 * @param {string} dir 
 * @param {string} baseDir 
 * @returns {{ fullPath: string, relPath: string }[]}
 */
function collectFiles(dir, baseDir = dir) {
    /** @type {{ fullPath: string, relPath: string }[]} */
    const results = [];
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    for (const entry of entries) {
        const fullPath = path.join(dir, entry.name);
        if (entry.isDirectory()) {
            results.push(...collectFiles(fullPath, baseDir));
        } else if (entry.isFile()) {
            const relPath = path.relative(baseDir, fullPath).replace(/\\/g, '/');
            results.push({ fullPath, relPath });
        }
    }
    return results;
}

/**
 * Pure Node.js zero-dependency ZIP archive generator (PKZIP standard).
 * Operates cross-platform without requiring the external `zip` CLI tool.
 * @param {{ fullPath: string, relPath: string }[]} files 
 * @param {string} outZipPath 
 */
function writeZip(files, outZipPath) {
    const localHeaders = [];
    const centralHeaders = [];
    let offset = 0;

    for (const file of files) {
        const data = fs.readFileSync(file.fullPath);
        const nameBuf = Buffer.from(file.relPath);
        const crc = zlib.crc32(data);
        const compressed = zlib.deflateRawSync(data);

        // Local file header (30 bytes + filename)
        const lh = Buffer.alloc(30 + nameBuf.length);
        lh.writeUInt32LE(0x04034b50, 0);
        lh.writeUInt16LE(20, 4);        // Version needed (2.0)
        lh.writeUInt16LE(0, 6);         // General purpose flag
        lh.writeUInt16LE(8, 8);         // Compression method: Deflate
        lh.writeUInt16LE(0, 10);        // Time
        lh.writeUInt16LE(0, 12);        // Date
        lh.writeUInt32LE(crc, 14);      // CRC-32
        lh.writeUInt32LE(compressed.length, 18); // Compressed size
        lh.writeUInt32LE(data.length, 22);       // Uncompressed size
        lh.writeUInt16LE(nameBuf.length, 26);    // Filename length
        lh.writeUInt16LE(0, 28);        // Extra field length
        nameBuf.copy(lh, 30);

        localHeaders.push(lh, compressed);

        // Central directory header (46 bytes + filename)
        const ch = Buffer.alloc(46 + nameBuf.length);
        ch.writeUInt32LE(0x02014b50, 0);
        ch.writeUInt16LE(20, 4);        // Version made by
        ch.writeUInt16LE(20, 6);        // Version needed
        ch.writeUInt16LE(0, 8);         // General purpose flag
        ch.writeUInt16LE(8, 10);        // Compression method: Deflate
        ch.writeUInt16LE(0, 12);        // Time
        ch.writeUInt16LE(0, 14);        // Date
        ch.writeUInt32LE(crc, 16);      // CRC-32
        ch.writeUInt32LE(compressed.length, 20); // Compressed size
        ch.writeUInt32LE(data.length, 24);       // Uncompressed size
        ch.writeUInt16LE(nameBuf.length, 28);    // Filename length
        ch.writeUInt16LE(0, 30);        // Extra field length
        ch.writeUInt16LE(0, 32);        // Comment length
        ch.writeUInt16LE(0, 34);        // Disk number start
        ch.writeUInt16LE(0, 36);        // Internal file attributes
        ch.writeUInt32LE(0x81a40000, 38); // External file attributes (regular file -rw-r--r--)
        ch.writeUInt32LE(offset, 42);   // Local header offset
        nameBuf.copy(ch, 46);

        centralHeaders.push(ch);
        offset += lh.length + compressed.length;
    }

    const cdOffset = offset;
    const cdSize = centralHeaders.reduce((acc, b) => acc + b.length, 0);

    // End of central directory record (22 bytes)
    const eocd = Buffer.alloc(22);
    eocd.writeUInt32LE(0x06054b50, 0);
    eocd.writeUInt16LE(0, 4);         // Number of this disk
    eocd.writeUInt16LE(0, 6);         // Disk where CD starts
    eocd.writeUInt16LE(files.length, 8);  // Total entries on this disk
    eocd.writeUInt16LE(files.length, 10); // Total entries
    eocd.writeUInt32LE(cdSize, 12);       // Size of CD
    eocd.writeUInt32LE(cdOffset, 16);     // Offset of start of CD
    eocd.writeUInt16LE(0, 20);            // Comment length

    const zipBuffer = Buffer.concat([...localHeaders, ...centralHeaders, eocd]);
    fs.writeFileSync(outZipPath, zipBuffer);
}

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

    // 3. Build Chrome package (clean manifest with service_worker, omitting firefox-specific keys)
    const chromeDir = path.join(DIST_EXTENSION, 'chrome');
    fs.mkdirSync(chromeDir, { recursive: true });
    fs.cpSync(EXTENSION_SRC, chromeDir, { recursive: true });

    const chromeManifestPath = path.join(chromeDir, 'manifest.json');
    const chromeManifest = JSON.parse(fs.readFileSync(chromeManifestPath, 'utf8'));
    delete chromeManifest.browser_specific_settings;
    fs.writeFileSync(chromeManifestPath, JSON.stringify(chromeManifest, null, 2), 'utf8');

    const chromeZip = path.join(DIST_EXTENSION, 'fgf-wiki-chrome.zip');
    writeZip(collectFiles(chromeDir), chromeZip);
    console.log(`✓ Created Chrome package: dist-extension/fgf-wiki-chrome.zip`);

    // 4. Build Firefox package (with gecko metadata, data_collection_permissions, and background script adapter)
    const firefoxDir = path.join(DIST_EXTENSION, 'firefox');
    fs.mkdirSync(firefoxDir, { recursive: true });
    fs.cpSync(EXTENSION_SRC, firefoxDir, { recursive: true });

    const ffManifestPath = path.join(firefoxDir, 'manifest.json');
    const ffManifest = JSON.parse(fs.readFileSync(ffManifestPath, 'utf8'));

    ffManifest.browser_specific_settings = {
        gecko: {
            id: "companion@fgfwiki.com",
            strict_min_version: "140.0",
            data_collection_permissions: {
                required: ["none"]
            }
        }
    };
    ffManifest.background = {
        scripts: ["background.js"]
    };

    fs.writeFileSync(ffManifestPath, JSON.stringify(ffManifest, null, 2), 'utf8');

    const firefoxZip = path.join(DIST_EXTENSION, 'fgf-wiki-firefox.zip');
    writeZip(collectFiles(firefoxDir), firefoxZip);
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
