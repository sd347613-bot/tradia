const fs = require('fs');
const path = require('path');

function walk(dir, callback) {
    const files = fs.readdirSync(dir);
    files.forEach(f => {
        let dirPath = path.join(dir, f);
        if (fs.statSync(dirPath).isDirectory()) {
            walk(dirPath, callback);
        } else {
            callback(dirPath);
        }
    });
}

const srcDir = path.resolve(__dirname, 'src');
console.log(`Scanning: ${srcDir}`);

walk(srcDir, (filePath) => {
    if (filePath.endsWith('.jsx') || filePath.endsWith('.js')) {
        console.log(`Checking ${filePath}`);
        let content = fs.readFileSync(filePath, 'utf8');
        let original = content;

        content = content.replace(/from ['"]\.\.\/utils['"]/g, "from '@/lib/utils'");
        content = content.replace(/from ['"]\.\/utils['"]/g, "from '@/lib/utils'");
        content = content.replace(/from ['"]\.\.\/components\//g, "from '@/components/");
        content = content.replace(/from ['"]\.\/components\//g, "from '@/components/");
        content = content.replace(/from ['"]\.\.\/api\//g, "from '@/api/");
        content = content.replace(/from ['"]\.\/api\//g, "from '@/api/");
        content = content.replace(/from ['"]\.\.\/hooks\//g, "from '@/hooks/");
        content = content.replace(/from ['"]\.\/hooks\//g, "from '@/hooks/");
        content = content.replace(/from ['"]\.\.\/lib\//g, "from '@/lib/");
        content = content.replace(/from ['"]\.\/lib\//g, "from '@/lib/");

        if (content !== original) {
            fs.writeFileSync(filePath, content, 'utf8');
            console.log(`  -> UPDATED`);
        }
    }
});
