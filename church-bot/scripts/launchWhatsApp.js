const { exec } = require('child_process');
require('dotenv').config();

exec(`"${process.env.WHATSAPP_PATH}"`, (error) => {
  if (error) {
    console.error(`❌ Failed to launch WhatsApp: ${error.message}`);
    return;
  }
  console.log(`✓ WhatsApp Desktop launched for ${process.env.PASTOR}`);
});