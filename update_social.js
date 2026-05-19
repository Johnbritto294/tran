const fs = require('fs');
const path = require('path');

const dir = 'c:\\Users\\jason\\OneDrive - Stackly\\Desktop\\trans theme';
const files = fs.readdirSync(dir).filter(f => f.endsWith('.html'));

let updatedFiles = 0;

files.forEach(file => {
    const filePath = path.join(dir, file);
    let content = fs.readFileSync(filePath, 'utf8');
    
    // Find the footer-social block and replace href="#" with href="404.html" inside it
    const newContent = content.replace(/<div class="footer-social">([\s\S]*?)<\/div>/g, (match, inner) => {
        return '<div class="footer-social">' + inner.replace(/<a href="#"/g, '<a href="404.html"') + '</div>';
    });
    
    if (content !== newContent) {
        fs.writeFileSync(filePath, newContent);
        updatedFiles++;
        console.log('Updated ' + file);
    }
});

console.log('Total files updated: ' + updatedFiles);
