require('dotenv').config();
const cron = require('node-cron');
const client = require('./whatsapp/client');

console.log("⏰ Testing scheduler...");

// Test immediate run
cron.schedule('* * * * *', () => {
  console.log("✅ Scheduler test - this should run every minute");
  require('./scripts/autoDevotional.js');
}, {
  scheduled: true,
  timezone: 'Africa/Johannesburg'
});

// Keep running
setInterval(() => {}, 1000);