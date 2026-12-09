require('dotenv').config();
const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

async function notificarVenta(venta) {
  const token = process.env.TELEGRAM_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!token || !chatId) {
    throw new Error('Faltan TELEGRAM_TOKEN o TELEGRAM_CHAT_ID en el archivo .env');
  }

  const listaProductos = venta.productos
    .map((item) => `• ${item.nombre} x${item.cantidad} ($${item.subtotal.toFixed(2)} MXN)`)
    .join('\n');

  const mensaje = [
    '🛒 Nueva venta registrada - Aguja & Vinilo',
    '',
    'Productos:',
    listaProductos,
    '',
    `Subtotal: $${venta.subtotal.toFixed(2)} MXN`,
    `Descuentos aplicados: -$${venta.descuentoTotal.toFixed(2)} MXN`,
    `Total final: $${venta.total.toFixed(2)} MXN`
  ].join('\n');

  const respuesta = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      chat_id: chatId,
      text: mensaje
    })
  });

  const resultado = await respuesta.json();
  if (!respuesta.ok || !resultado.ok) {
    throw new Error(resultado.description || 'Error al enviar mensaje a Telegram');
  }
}

app.post('/api/comprar', async (req, res) => {
  const { productos, subtotal, descuentoTotal, total } = req.body;

  if (!Array.isArray(productos) || productos.length === 0) {
    return res.status(400).json({ ok: false, mensaje: 'El carrito está vacío.' });
  }

  try {
    await notificarVenta({ productos, subtotal, descuentoTotal, total });
    res.json({
      ok: true,
      mensaje: 'Compra confirmada y notificación enviada a Telegram.'
    });
  } catch (error) {
    console.error('Error en Telegram:', error.message);
    res.status(502).json({
      ok: false,
      compraConfirmada: true,
      mensaje: `Compra registrada, pero falló la notificación a Telegram: ${error.message}`
    });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});