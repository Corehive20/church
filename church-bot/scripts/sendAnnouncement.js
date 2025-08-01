const client = require('../whatsapp/client');
require('dotenv').config();

const announcement = process.argv[2];
if (!announcement) {
  console.error('Usage: node sendAnnouncement.js "Your message"');
  process.exit(1);
}

client.on('ready', async () => {
  try {
    const groups = process.env.TARGET_GROUPS.split(',');
    const fullMessage = `📢 *Announcement*:\n\n${announcement}\n\n${process.env.MESSAGE_SIGNATURE || ''}`;
    
    for (const groupName of groups) {
      const chats = await client.getChats();
      const group = chats.find(chat => chat.isGroup && chat.name.trim() === groupName.trim());
      
      if (group) {
        await group.sendMessage(fullMessage);
        console.log(`✅ Sent to ${groupName}`);
      } else {
        console.log(`❌ Group not found: ${groupName}`);
      }
    }
  } catch (error) {
    console.error('❌ Announcement failed:', error);
  } finally {
    process.exit();
  }
});