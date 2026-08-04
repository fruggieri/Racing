const { startSock, extractText } = require('./src/whatsapp');

startSock((msg, sock) => {
  const from = msg.key.remoteJid;
  const text = extractText(msg);
  console.log(`[${new Date().toISOString()}] ${from}: ${text}`);
});
