const fs = require('fs');
const path = require('path');

function replaceInFile(filePath) {
    let content = fs.readFileSync(filePath, 'utf8');
    let originalContent = content;

    // Remove <Navigation /> component calls
    content = content.replace(/<Navigation\s*(isTransparent={[^}]+})?\s*\/>\r?\n?/g, '');

    // Remove import Navigation from...
    content = content.replace(/import\s+Navigation\s+from\s+['"][^'"]+['"];\r?\n?/g, '');

    // Remove <Footer />
    content = content.replace(/<Footer\s*\/>\r?\n?/g, '');
    content = content.replace(/import\s+Footer\s+from\s+['"][^'"]+['"];\r?\n?/g, '');

    // Remove <FooterLanding />
    content = content.replace(/<FooterLanding\s*\/>\r?\n?/g, '');
    content = content.replace(/import\s+FooterLanding\s+from\s+['"][^'"]+['"];\r?\n?/g, '');


    if (content !== originalContent) {
        fs.writeFileSync(filePath, content, 'utf8');
        console.log('Updated: ' + filePath);
    }
}

function processDir(dir) {
    const files = fs.readdirSync(dir);
    for (const file of files) {
        const fullPath = path.join(dir, file);
        if (fs.statSync(fullPath).isDirectory()) {
            processDir(fullPath);
        } else if (fullPath.endsWith('.tsx') || fullPath.endsWith('.ts')) {
            replaceInFile(fullPath);
        }
    }
}

processDir(path.join(process.cwd(), 'src/pages'));
processDir(path.join(process.cwd(), 'src/components/home'));
processDir(path.join(process.cwd(), 'src/components/booking'));
