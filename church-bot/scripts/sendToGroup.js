const client = require('../whatsapp/client');
require('dotenv').config();

const [groupName, message] = process.argv.slice(2);
if (!groupName || !message) {
  console.error('Usage: node sendToGroup.js "Group Name" "Your message"');
  process.exit(1);
}

client.on('ready', async () => {
  try {
    const chats = await client.getChats();
    const group = chats.find(chat => 
      chat.isGroup && chat.name.trim() === groupName.trim()
    );
    
    if (group) {
      await group.sendMessage(message);
      console.log(`✅ Sent to ${groupName}`);
    } else {
      console.log(`❌ Group not found. Available groups:`);
      chats.filter(c => c.isGroup).forEach(g => console.log(`- ${g.name}`));
    }
  } catch (error) {
    console.error('❌ Send failed:', error);
  } finally {
    process.exit();
  }
});