// Uso: node src/send.js "5491122334455@s.whatsapp.net" "Hola desde Baileys"
const { startSock, sendMessage } = require('./whatsapp');

const [, , jid, ...textParts] = process.argv;

if (!jid || textParts.length === 0) {
  console.error('Uso: node src/send.js <numero@s.whatsapp.net> <mensaje>');
  process.exit(1);
}

(async () => {
  const sock = await startSock();
  sock.ev.on('connection.update', async ({ connection }) => {
    if (connection === 'open') {
      await sendMessage(sock, jid, textParts.join(' '));
      console.log('Mensaje enviado.');
      process.exit(0);
    }
  });
})();
