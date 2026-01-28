// Auto-detect tunnel URL from cloudflared output
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('Starting tunnel to detect URL...\n');

const tunnel = spawn('cloudflared', [
  'tunnel',
  '--url', 'http://localhost:3000'
], {
  shell: true,
  stdio: ['ignore', 'pipe', 'pipe']
});

let tunnelUrl = null;
let outputBuffer = '';

// Set timeout
const timeout = setTimeout(() => {
  if (!tunnelUrl) {
    console.log('\n⏱️  Timeout - Could not detect tunnel URL automatically');
    console.log('Please check tunnel window manually and use GET_TUNNEL_URL.bat');
    tunnel.kill();
    process.exit(1);
  }
}, 30000);

tunnel.stdout.on('data', (data) => {
  const text = data.toString();
  outputBuffer += text;
  process.stdout.write(text); // Show output to user
  
  // Look for URL pattern
  const urlMatch = text.match(/https:\/\/[a-z0-9-]+\.trycloudflare\.com/gi);
  if (urlMatch && urlMatch.length > 0) {
    tunnelUrl = urlMatch[0];
    console.log('\n\n✅ Detected Tunnel URL:', tunnelUrl);
    updateCodeFiles(tunnelUrl);
    clearTimeout(timeout);
    // Keep tunnel running in background
    console.log('\n✅ Tunnel is running! URL has been set in code.');
    console.log('You can close this window - tunnel will keep running.\n');
  }
});

tunnel.stderr.on('data', (data) => {
  const text = data.toString();
  outputBuffer += text;
  process.stderr.write(text);
  
  // Also check stderr for URL
  const urlMatch = text.match(/https:\/\/[a-z0-9-]+\.trycloudflare\.com/gi);
  if (urlMatch && urlMatch.length > 0) {
    tunnelUrl = urlMatch[0];
    console.log('\n\n✅ Detected Tunnel URL:', tunnelUrl);
    updateCodeFiles(tunnelUrl);
    clearTimeout(timeout);
  }
});

function updateCodeFiles(url) {
  console.log('\nUpdating code files...\n');
  
  // Update mobile app
  const mobilePath = path.join(__dirname, '../mobile/services/SocketService.js');
  try {
    let content = fs.readFileSync(mobilePath, 'utf8');
    const oldUrl = content.match(/const DEFAULT_SERVER_URL = '([^']+)';/);
    if (oldUrl) {
      content = content.replace(
        /const DEFAULT_SERVER_URL = '[^']*';/,
        `const DEFAULT_SERVER_URL = '${url}';`
      );
      fs.writeFileSync(mobilePath, content, 'utf8');
      console.log('✅ Updated: mobile/services/SocketService.js');
    }
  } catch (error) {
    console.error('❌ Error updating mobile app:', error.message);
  }
  
  // Update web dashboard
  const webPath = path.join(__dirname, '../web/src/App.jsx');
  try {
    let content = fs.readFileSync(webPath, 'utf8');
    content = content.replace(
      /const SERVER_URL = process\.env\.VITE_SERVER_URL \|\| '[^']*';/,
      `const SERVER_URL = process.env.VITE_SERVER_URL || '${url}';`
    );
    fs.writeFileSync(webPath, content, 'utf8');
    console.log('✅ Updated: web/src/App.jsx');
  } catch (error) {
    console.error('❌ Error updating web dashboard:', error.message);
  }
  
  console.log('\n✅ All files updated with URL:', url);
  console.log('\nNext steps:');
  console.log('1. Dashboard rebuild: cd web && npm run build');
  console.log('2. APK rebuild: cd mobile && eas build --platform android --profile preview');
}

tunnel.on('close', (code) => {
  if (tunnelUrl) {
    console.log('\n✅ Tunnel URL detected and set!');
  } else {
    console.log('\n⚠️  Tunnel closed before URL could be detected');
  }
});

tunnel.on('error', (error) => {
  console.error('❌ Error starting tunnel:', error.message);
  process.exit(1);
});

