const fs = require('fs');
const path = require('path');

function walk(dir, callback) {
    if (!fs.existsSync(dir)) return;
    const files = fs.readdirSync(dir);
    files.forEach(f => {
        let dirPath = path.join(dir, f);
        if (fs.statSync(dirPath).isDirectory()) {
            if (f !== 'node_modules' && f !== '.git' && f !== '.gemini') {
                walk(dirPath, callback);
            }
        } else {
            callback(dirPath);
        }
    });
}

function convert(filePath) {
    const buffer = fs.readFileSync(filePath);
    // Check for UTF-16LE BOM (FF FE)
    if (buffer[0] === 0xFF && buffer[1] === 0xFE) {
        console.log(`Converting UTF-16LE: ${filePath}`);
        const content = buffer.toString('utf16le');
        fs.writeFileSync(filePath, content, 'utf8');
    }
}

const rootDir = path.resolve(__dirname);
console.log(`Converting files in ${rootDir}...`);

walk(rootDir, (filePath) => {
    const ext = path.extname(filePath);
    const fileName = path.basename(filePath);
    const parentDir = path.basename(path.dirname(filePath));

    if (
        ['.js', '.jsx', '.ts', '.tsx', '.json', '.html', '.css'].includes(ext) ||
        (parentDir === 'schemas') ||
        ['README.md', '.gitignore'].includes(fileName)
    ) {
        convert(filePath);
    }
});
console.log('Done.');

