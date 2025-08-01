const client = require('../whatsapp/client');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const getDevotional = () => {
  const today = new Date().toLocaleDateString('en-ZA');
  return `📖 *${process.env.CHURCH_NAME} Daily Devotional* - ${today}\n\n` +
         `"Trust in the Lord with all your heart." - Proverbs 3:5\n\n` +
         `*Reflection from ${process.env.PASTOR}*: ` +
         `Let this Word guide your day. Amen.`;
};

client.on('ready', async () => {
  const groups = process.env.TARGET_GROUPS.split(',');
  const devotional = getDevotional();
  
  for (const groupName of groups) {
    const chats = await client.getChats();
    const group = chats.find(chat => chat.isGroup && chat.name.trim() === groupName.trim());
    
    if (group) {
      await group.sendMessage(devotional);
      console.log(`✅ ${process.env.PASTOR}'s devotional sent to ${groupName}`);
    }
  }
  process.exit();
});