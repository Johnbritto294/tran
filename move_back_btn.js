const fs = require('fs');
const path = require('path');

const dir = 'c:\\Users\\jason\\OneDrive - Stackly\\Desktop\\trans theme';
const files = fs.readdirSync(dir).filter(f => f.endsWith('.html') && f !== '404.html');

files.forEach(file => {
    let content = fs.readFileSync(path.join(dir, file), 'utf8');
    
    // 1. Remove the old back button
    content = content.replace(/<button onclick="toggleMobileMenu\(\)" style="background:none;border:none;color:rgba\(255,255,255,0\.7\);font-size:16px;margin-bottom:16px;text-align:left;display:flex;align-items:center;gap:8px;cursor:pointer;padding:0 12px;">[\s\S]*?<\/button>\s*/g, '');
    
    // 2. Insert it after the Login button specifically inside the mobileMenu block
    content = content.replace(/(<div id="mobileMenu"[\s\S]*?<a href="login\.html" class="btn-primary"[\s\S]*?>Login<\/a>)/, `$1
            <button onclick="toggleMobileMenu()" style="background:rgba(255,255,255,0.05);border:1px solid rgba(255,255,255,0.1);border-radius:12px;color:white;font-size:16px;margin-top:8px;justify-content:center;display:flex;align-items:center;gap:8px;cursor:pointer;padding:12px;width:100%;transition:background 0.3s;">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
                Back
            </button>`);
            
    fs.writeFileSync(path.join(dir, file), content);
    console.log('Processed ' + file);
});
