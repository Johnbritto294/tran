const fs = require('fs');
const path = require('path');

const dir = 'c:\\Users\\jason\\OneDrive - Stackly\\Desktop\\trans theme';
const files = fs.readdirSync(dir).filter(f => f.endsWith('.html'));

let updatedFiles = 0;

files.forEach(file => {
    const filePath = path.join(dir, file);
    let content = fs.readFileSync(filePath, 'utf8');
    
    // Only process if it has a mobileMenu
    if (content.includes('id="mobileMenu"') && !content.includes('Back</button>')) {
        content = content.replace(/(<div id="mobileMenu"[^>]*>)/, `$1
        <button onclick="toggleMobileMenu()" style="background:none;border:none;color:rgba(255,255,255,0.7);font-size:16px;margin-bottom:16px;text-align:left;display:flex;align-items:center;gap:8px;cursor:pointer;padding:0 12px;">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
            Back
        </button>`);
        
        fs.writeFileSync(filePath, content);
        updatedFiles++;
        console.log('Updated ' + file);
    }
});

console.log('Total files updated: ' + updatedFiles);
