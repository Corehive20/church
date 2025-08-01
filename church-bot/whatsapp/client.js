const { Client, LocalAuth } = require('whatsapp-web.js');
const { exec } = require('child_process');
const qrcode = require('qrcode-terminal');
require('dotenv').config();

// Auto-launch WhatsApp Desktop
if (process.env.AUTO_LAUNCH === 'true') {
  exec(`"${process.env.WHATSAPP_PATH}"`, (err) => {
    if (err) console.error('❌ Failed to launch WhatsApp:', err);
  });
}

const client = new Client({
  authStrategy: new LocalAuth({
    dataPath: './whatsapp-session',
    clientId: 'scc-ps-mpho'  // Unique ID for Pastor Mpho's bot
  }),
  puppeteer: {
    product: 'chrome',
    headless: false,  // Visible window for debugging
    args: ['--no-sandbox']
  }
});

client.on('qr', qr => {
  console.log('\n=== PASTOR MPHO - SCAN QR ===');
  qrcode.generate(qr, { small: true });
});

client.on('ready', () => {
  console.log(`✅ ${process.env.PASTOR}'s Bot Active!`);
  console.log('Monitoring groups:', process.env.TARGET_GROUPS);
});

module.exports = client;