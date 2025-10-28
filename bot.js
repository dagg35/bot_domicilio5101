const TelegramBot = require('node-telegram-bot-api');

// Configuración desde variables de entorno
const TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const CHANNEL_ID = process.env.TELEGRAM_CHANNEL_ID || '-1003121062543';

if (!TOKEN) {
  console.error('❌ ERROR: No se encontró TELEGRAM_BOT_TOKEN');
  process.exit(1);
}

console.log('🚚 Iniciando Bot de Envíos a Domicilio...');
console.log('📊 Configuración:');
console.log('   - Canal ID:', CHANNEL_ID);
console.log('   - Token:', TOKEN ? '✅ Configurado' : '❌ Faltante');

const bot = new TelegramBot(TOKEN, { polling: true });

bot.on('message', (msg) => {
  console.log('📨 Mensaje recibido de:', msg.chat.id);
  console.log('💬 Contenido:', msg.text);
  
  // No reenviar mensajes del canal mismo
  if (msg.chat.id.toString() !== CHANNEL_ID) {
    console.log('🔄 Reenviando al canal...');
    
    const mensajeFormateado = `🚚 **NUEVO ENVÍO**\n${msg.text}\n⏰ ${new Date().toLocaleString('es-MX')}`;
    
    bot.sendMessage(CHANNEL_ID, mensajeFormateado, { parse_mode: 'HTML' })
      .then(() => {
        console.log('✅ Mensaje enviado al canal correctamente');
      })
      .catch((error) => {
        console.log('❌ Error enviando al canal:', error.message);
      });
  }
});

bot.on('polling_error', (error) => {
  console.log('🔴 Error de polling:', error.message);
});

console.log('🤖 Bot activo y escuchando mensajes...');
