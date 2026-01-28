// Cloudflare Tunnel Setup with Named Tunnel (Stable URL)
const { spawn } = require('child_process');
const path = require('path');

const TUNNEL_NAME = 'phone-remote';
const PORT = 3000;

console.log('========================================');
console.log('   Cloudflare Tunnel Setup');
console.log('========================================');
console.log('\nThis will create a STABLE tunnel URL');
console.log('that does NOT change on restart!\n');

// Check if cloudflared is installed
const checkCloudflared = spawn('cloudflared', ['--version'], { shell: true });

checkCloudflared.on('error', (error) => {
  console.error('❌ cloudflared not found!');
  console.log('\nPlease install cloudflared:');
  console.log('1. Download from: https://github.com/cloudflare/cloudflared/releases');
  console.log('2. Extract and add to PATH');
  console.log('3. Or place cloudflared.exe in this folder\n');
  process.exit(1);
});

checkCloudflared.on('close', (code) => {
  if (code === 0) {
    console.log('✅ cloudflared found!\n');
    startTunnel();
  }
});

function startTunnel() {
  console.log('Starting Cloudflare Tunnel...\n');
  
  // First, login if not already logged in
  console.log('Step 1: Login to Cloudflare (if not already)...');
  const login = spawn('cloudflared', ['tunnel', 'login'], {
    stdio: 'inherit',
    shell: true
  });

  login.on('close', (code) => {
    if (code === 0 || code === null) {
      console.log('\n✅ Login successful!\n');
      createTunnel();
    } else {
      console.log('\n⚠️  Login skipped (may already be logged in)\n');
      createTunnel();
    }
  });
}

function createTunnel() {
  console.log('Step 2: Creating named tunnel (if not exists)...');
  
  // Check if tunnel exists
  const checkTunnel = spawn('cloudflared', ['tunnel', 'list'], {
    shell: true,
    stdio: 'pipe'
  });

  let tunnelExists = false;
  checkTunnel.stdout.on('data', (data) => {
    if (data.toString().includes(TUNNEL_NAME)) {
      tunnelExists = true;
    }
  });

  checkTunnel.on('close', () => {
    if (!tunnelExists) {
      console.log(`Creating tunnel: ${TUNNEL_NAME}...`);
      const create = spawn('cloudflared', ['tunnel', 'create', TUNNEL_NAME], {
        stdio: 'inherit',
        shell: true
      });

      create.on('close', () => {
        console.log('\n✅ Tunnel created!\n');
        runTunnel();
      });
    } else {
      console.log(`✅ Tunnel "${TUNNEL_NAME}" already exists!\n`);
      runTunnel();
    }
  });
}

function runTunnel() {
  console.log('Step 3: Starting tunnel...');
  console.log(`Tunnel: ${TUNNEL_NAME}`);
  console.log(`Local: http://localhost:${PORT}\n`);
  console.log('========================================');
  console.log('   Tunnel Starting...');
  console.log('========================================\n');

  // Run tunnel
  const tunnel = spawn('cloudflared', [
    'tunnel',
    'run',
    '--url', `http://localhost:${PORT}`,
    TUNNEL_NAME
  ], {
    stdio: 'inherit',
    shell: true
  });

  tunnel.on('error', (error) => {
    console.error('❌ Error starting tunnel:', error);
    console.log('\nTrying quick tunnel instead...\n');
    startQuickTunnel();
  });

  tunnel.on('close', (code) => {
    if (code !== 0 && code !== null) {
      console.log('\n⚠️  Named tunnel failed, using quick tunnel...\n');
      startQuickTunnel();
    }
  });
}

function startQuickTunnel() {
  console.log('Using quick tunnel (URL will change on restart)...');
  console.log('For stable URL, use named tunnel setup above.\n');
  
  const quickTunnel = spawn('cloudflared', [
    'tunnel',
    '--url', `http://localhost:${PORT}`
  ], {
    stdio: 'inherit',
    shell: true
  });

  quickTunnel.on('error', (error) => {
    console.error('❌ Error:', error);
    process.exit(1);
  });
}

