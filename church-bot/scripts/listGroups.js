const client = require('../whatsapp/client');
require('dotenv').config();

client.on('ready', async () => {
  try {
    const chats = await client.getChats();
    const groups = chats.filter(chat => chat.isGroup);
    
    console.log('=== WHATSAPP GROUPS ===');
    groups.forEach(group => {
      console.log(`- "${group.name}" (${group.id._serialized})`);
    });

    console.log('\n=== CONFIGURATION ===');
    console.log(`Current .env TARGET_GROUPS: ${process.env.TARGET_GROUPS}`);
  } catch (error) {
    console.error('❌ Error listing groups:', error);
  } finally {
    process.exit();
  }
});