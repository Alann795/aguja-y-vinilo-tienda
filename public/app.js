const PRODUCTOS = [
  // === 25 DISCOS CD (id 1 al 25) ===
  { id: 1, categoria: 'cd', artista: 'Kendrick Lamar', nombre: 'To Pimp a Butterfly', precio: 280, imgs: ['img/2.png', 'img/cd-1b.jpg'] },
  { id: 2, categoria: 'cd', artista: 'Radiohead', nombre: 'OK Computer', precio: 260, imgs: ['img/1.png', 'img/cd-2b.jpg'] },
  { id: 3, categoria: 'cd', artista: 'Radiohead', nombre: 'In Rainbows', precio: 320, imgs: ['img/3.png', 'img/cd-3b.jpg'] },
  { id: 4, categoria: 'cd', artista: 'Pink Floyd', nombre: 'Wish You Were Here', precio: 290, imgs: ['img/4.png', 'img/cd-4b.jpg'] },
  { id: 5, categoria: 'cd', artista: 'Pink Floyd', nombre: 'The Dark Side of the Moon', precio: 270, imgs: ['img/5.png', 'img/cd-5b.jpg'] },
  { id: 6, categoria: 'cd', artista: 'Radiohead', nombre: 'Kid A', precio: 310, imgs: ['img/6.png', 'img/cd-6b.jpg'] },
  { id: 7, categoria: 'cd', artista: 'The Beatles', nombre: 'Abbey Road', precio: 250, imgs: ['img/7.png', 'img/cd-7b.jpg'] },
  { id: 8, categoria: 'cd', artista: 'The Beatles', nombre: 'Revolver', precio: 240, imgs: ['img/8.png', 'img/cd-8b.jpg'] },
  { id: 9, categoria: 'cd', artista: 'Tyler, The Creator', nombre: 'Igor', precio: 295, imgs: ['img/9.png', 'img/cd-9b.jpg'] },
  { id: 10, categoria: 'cd', artista: 'Kanye West', nombre: 'My Beautiful Dark Twisted Fantasy', precio: 275, imgs: ['img/10.png', 'img/cd-10b.jpg'] },
  { id: 11, categoria: 'cd', artista: 'The Smiths', nombre: 'The Queen Is Dead', precio: 285, imgs: ['img/11.png', 'img/cd-11b.jpg'] },
  { id: 12, categoria: 'cd', artista: 'The Beatles', nombre: 'Sgt. Peppers Lonely Hearts Club Band', precio: 265, imgs: ['img/12.png', 'img/cd-12b.jpg'] },
  { id: 13, categoria: 'cd', artista: 'Daft Punk', nombre: 'Discovery', precio: 290, imgs: ['img/13.png', 'img/cd-13b.jpg'] },
  { id: 14, categoria: 'cd', artista: 'Frank Ocean', nombre: 'Blonde', precio: 300, imgs: ['img/14.png', 'img/cd-14b.jpg'] },
  { id: 15, categoria: 'cd', artista: 'MF DOOM', nombre: 'Mm..Food', precio: 255, imgs: ['img/15.png', 'img/cd-15b.jpg'] },
  { id: 16, categoria: 'cd', artista: 'The Strokes', nombre: 'Is This It', precio: 330, imgs: ['img/16.png', 'img/cd-16b.jpg'] },
  { id: 17, categoria: 'cd', artista: 'Metallica', nombre: 'Master of Puppets', precio: 270, imgs: ['img/17.png', 'img/cd-17b.jpg'] },
  { id: 18, categoria: 'cd', artista: 'System of a Down', nombre: 'Toxicity', precio: 260, imgs: ['img/18.png', 'img/cd-18b.jpg'] },
  { id: 19, categoria: 'cd', artista: 'Michael Jackson', nombre: 'Thriller', precio: 295, imgs: ['img/19.png', 'img/cd-19b.jpg'] },
  { id: 20, categoria: 'cd', artista: 'Gustavo Cerati', nombre: 'Bocanada', precio: 245, imgs: ['img/20.png', 'img/cd-20b.jpg'] },
  { id: 21, categoria: 'cd', artista: 'Gorillaz', nombre: 'Demon Days', precio: 280, imgs: ['img/21.png', 'img/cd-21b.jpg'] },
  { id: 22, categoria: 'cd', artista: 'Charli xcx', nombre: 'Brat', precio: 275, imgs: ['img/22.png', 'img/cd-22b.jpg'] },
  { id: 23, categoria: 'cd', artista: 'Travis Scott', nombre: 'Rodeo', precio: 290, imgs: ['img/23.png', 'img/cd-23b.jpg'] },
  { id: 24, categoria: 'cd', artista: 'The Strokes', nombre: 'The New Abnormal', precio: 310, imgs: ['img/24.png', 'img/cd-24b.jpg'] },
  { id: 25, categoria: 'cd', artista: 'Deftones', nombre: 'Around the Fur', precio: 300, imgs: ['img/25.png', 'img/cd-25b.jpg'] },

  // === 10 VINILOS (id 26 al 35 · 20% DTO) ===
  { id: 26, categoria: 'vinilo', artista: 'King Crimson', nombre: 'Starless (LP)', precio: 650, imgs: ['img/v1.png', 'img/vinilo-1b.jpg'] },
  { id: 27, categoria: 'vinilo', artista: 'The Beatles', nombre: 'A Day in the Life (LP)', precio: 590, imgs: ['img/v2.png', 'img/vinilo-2b.jpg'] },
  { id: 28, categoria: 'vinilo', artista: 'David Bowie', nombre: '"Heroes" (LP)', precio: 620, imgs: ['img/v3.png', 'img/vinilo-3b.jpg'] },
  { id: 29, categoria: 'vinilo', artista: 'Pink Floyd', nombre: 'Shine On You Crazy Diamond (1-5) (LP)', precio: 680, imgs: ['img/v4.png', 'img/vinilo-4b.jpg'] },
  { id: 30, categoria: 'vinilo', artista: 'The Beatles', nombre: 'Strawberry Fields Forever (LP)', precio: 610, imgs: ['img/v5.png', 'img/vinilo-5b.jpg'] },
  { id: 31, categoria: 'vinilo', artista: 'King Crimson', nombre: '21st Century Schizoid Man (Including) (LP Doble)', precio: 850, imgs: ['img/v6.png', 'img/vinilo-6b.jpg'] },
  { id: 32, categoria: 'vinilo', artista: 'Godspeed You Black Emperor!', nombre: 'Sleep (LP)', precio: 640, imgs: ['img/v7.png', 'img/vinilo-7b.jpg'] },
  { id: 33, categoria: 'vinilo', artista: 'The Smiths', nombre: 'There Is a Light That Never Goes Out (LP)', precio: 580, imgs: ['img/v8.png', 'img/vinilo-8b.jpg'] },
  { id: 34, categoria: 'vinilo', artista: 'Radiohead', nombre: 'Paranoid Android (LP)', precio: 630, imgs: ['img/v9.png', 'img/vinilo-9b.jpg'] },
  { id: 35, categoria: 'vinilo', artista: 'my bloody valentine', nombre: 'When You Sleep (LP Doble)', precio: 890, imgs: ['img/v10.png', 'img/vinilo-10b.jpg'] },

  // === 5 CASETES (id 36 al 40 · Promo 2x1) ===
  { id: 36, categoria: 'casete', artista: 'Kendrick Lamar', nombre: 'Sing About Me, I', precio: 180, imgs: ['img/c1.png', 'img/casete-1b.jpg'] },
  { id: 37, categoria: 'casete', artista: 'Talking Heads', nombre: 'Once in a Lifetime', precio: 195, imgs: ['img/c2.png', 'img/casete-2b.jpg'] },
  { id: 38, categoria: 'casete', artista: 'Pink Floyd', nombre: 'Echoes', precio: 170, imgs: ['img/c3.png', 'img/casete-3b.jpg'] },
  { id: 39, categoria: 'casete', artista: 'David Bowie', nombre: 'Life on Mars?', precio: 165, imgs: ['img/c4.png', 'img/casete-4b.jpg'] },
  { id: 40, categoria: 'casete', artista: 'Radiohead', nombre: 'Weird Fishes / Arpeggi', precio: 210, imgs: ['img/c5.png', 'img/casete-5b.jpg'] },

  // === 5 PLAYERAS MERCH (id 41 al 45) ===
  { id: 41, categoria: 'playera', artista: 'Aguja & Vinilo', nombre: 'Playera Oversize · Tour', precio: 390, imgs: ['img/01.png', 'img/playera-1b.jpg'] },
  { id: 42, categoria: 'playera', artista: 'The Night Owls', nombre: 'Playera Arctic Echoes', precio: 420, imgs: ['img/02.png', 'img/playera-2b.jpg'] },
  { id: 43, categoria: 'playera', artista: 'Velvet Static', nombre: 'Playera Garage Club', precio: 380, imgs: ['img/03.png', 'img/playera-3b.jpg'] },
  { id: 44, categoria: 'playera', artista: 'Cámara Oscura', nombre: 'Playera Post-Punk 84', precio: 410, imgs: ['img/04.png', 'img/playera-4b.jpg'] },
  { id: 45, categoria: 'playera', artista: 'Soda & Distorsión', nombre: 'Playera Foro Live', precio: 430, imgs: ['img/05.png', 'img/playera-5b.jpg'] },

  // === 5 DISPOSITIVOS DE SONIDO (id 46 al 50) ===
  { id: 46, categoria: 'audio', artista: 'Audio Hi-Fi', nombre: 'Bocina Bluetooth · Amp Style', precio: 890, imgs: ['img/a.png', 'img/audio-1b.jpg'] },
  { id: 47, categoria: 'audio', artista: 'Audio Hi-Fi', nombre: 'Audífonos · Monitor Pro', precio: 1250, imgs: ['img/b.png', 'img/audio-2b.jpg'] },
  { id: 48, categoria: 'audio', artista: 'Audio Hi-Fi', nombre: 'Tornamesa · Vintage Portátil', precio: 2150, imgs: ['img/c.png', 'img/audio-3b.jpg'] },
  { id: 49, categoria: 'audio', artista: 'Audio Hi-Fi', nombre: 'Barra de Sonido · Studio Compact', precio: 1680, imgs: ['img/d.png', 'img/audio-4b.jpg'] },
  { id: 50, categoria: 'audio', artista: 'Audio Hi-Fi', nombre: 'Preamplificador Phono · Tube Mini', precio: 980, imgs: ['img/e.png', 'img/audio-5b.jpg'] }
];

// Respaldo SVG automático si aún no colocas la foto en public/img/
const FALLBACK_SVG = {
  cd: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 240 160'><rect width='240' height='160' fill='%2318181b'/><circle cx='120' cy='80' r='52' fill='%23d4d4d8' stroke='%2371717a' stroke-width='2'/><circle cx='120' cy='80' r='14' fill='%2318181b' stroke='%23e11d48' stroke-width='3'/></svg>",
  vinilo: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 240 160'><rect width='240' height='160' fill='%2318181b'/><circle cx='120' cy='80' r='56' fill='%2309090b' stroke='%233f3f46' stroke-width='2'/><circle cx='120' cy='80' r='19' fill='%23e11d48'/><circle cx='120' cy='80' r='5' fill='%23ffffff'/></svg>",
  casete: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 240 160'><rect width='240' height='160' fill='%2318181b'/><rect x='50' y='35' width='140' height='90' rx='8' fill='%23f59e0b'/><rect x='70' y='52' width='100' height='32' rx='4' fill='%2318181b'/><circle cx='94' cy='68' r='8' fill='%23f4f4f5'/><circle cx='146' cy='68' r='8' fill='%23f4f4f5'/></svg>",
  playera: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 240 160'><rect width='240' height='160' fill='%2318181b'/><path d='M75 25 L100 25 Q120 40 140 25 L165 25 L190 55 L170 72 L158 60 L158 135 L82 135 L82 60 L70 72 L50 55 Z' fill='%2327272a' stroke='%2352525b' stroke-width='2'/><circle cx='120' cy='85' r='16' fill='%23e11d48'/></svg>",
  audio: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 240 160'><rect width='240' height='160' fill='%2318181b'/><rect x='45' y='40' width='150' height='85' rx='10' fill='%2327272a' stroke='%23f59e0b' stroke-width='3'/><circle cx='88' cy='82' r='22' fill='%2309090b' stroke='%2371717a' stroke-width='2'/><circle cx='152' cy='82' r='22' fill='%2309090b' stroke='%2371717a' stroke-width='2'/></svg>"
};

let carrito = [];

const contenedorCarrito = document.getElementById('carrito-items');
const contadorNav = document.getElementById('contador-nav');
const subtotalEl = document.getElementById('subtotal-valor');
const detalleDescuentosEl = document.getElementById('detalle-descuentos');
const totalEl = document.getElementById('total-valor');
const btnConfirmar = document.getElementById('btn-confirmar');
const estadoCompraEl = document.getElementById('estado-compra');

function renderizarCatalogo() {
  const grids = {
    cd: document.getElementById('grid-cd'),
    vinilo: document.getElementById('grid-vinilo'),
    casete: document.getElementById('grid-casete'),
    playera: document.getElementById('grid-playera'),
    audio: document.getElementById('grid-audio')
  };

  PRODUCTOS.forEach((prod) => {
    const grid = grids[prod.categoria];
    if (!grid) return;

    const badge =
      prod.categoria === 'vinilo'
        ? '<span class="badge-promo">20% DTO</span>'
        : prod.categoria === 'casete'
        ? '<span class="badge-promo">2×1</span>'
        : '';

    const fallback = FALLBACK_SVG[prod.categoria];
    const card = document.createElement('article');
    card.className = 'producto-card';

    card.innerHTML = `
      <div class="galeria-producto">
        <img class="img-principal" src="${prod.imgs[0]}" alt="${prod.artista} - ${prod.nombre}" onerror="this.onerror=null;this.src='${fallback}'" />
        <div class="miniaturas">
          <button type="button" class="miniatura-btn activa" data-src="${prod.imgs[0]}">Vista 1</button>
          <button type="button" class="miniatura-btn" data-src="${prod.imgs[1]}">Vista 2</button>
        </div>
      </div>
      <div class="producto-info">
        ${badge}
        <span class="artista-nombre">${prod.artista}</span>
        <h3>${prod.nombre}</h3>
        <p class="precio">$${prod.precio.toFixed(2)} MXN</p>
        <button class="btn-agregar" data-id="${prod.id}">Agregar al carrito</button>
      </div>
    `;

    const imgPrincipal = card.querySelector('.img-principal');
    const miniBtns = card.querySelectorAll('.miniatura-btn');
    miniBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        imgPrincipal.onerror = () => {
          imgPrincipal.onerror = null;
          imgPrincipal.src = fallback;
        };
        imgPrincipal.src = btn.dataset.src;
        miniBtns.forEach((b) => b.classList.remove('activa'));
        btn.classList.add('activa');
      });
    });

    card.querySelector('.btn-agregar').addEventListener('click', () => {
      agregarAlCarrito(prod.id);
    });

    grid.appendChild(card);
  });
}

function agregarAlCarrito(id) {
  const producto = PRODUCTOS.find((p) => p.id === id);
  if (!producto) return;

  const existente = carrito.find((item) => item.id === id);
  if (existente) {
    existente.cantidad += 1;
  } else {
    carrito.push({ ...producto, cantidad: 1 });
  }

  estadoCompraEl.textContent = '';
  renderizarCarrito();
}

function cambiarCantidad(id, delta) {
  const item = carrito.find((p) => p.id === id);
  if (!item) return;

  item.cantidad += delta;
  if (item.cantidad <= 0) {
    carrito = carrito.filter((p) => p.id !== id);
  }
  renderizarCarrito();
}

function quitarProducto(id) {
  carrito = carrito.filter((p) => p.id !== id);
  renderizarCarrito();
}

function calcularTotales() {
  const subtotal = carrito.reduce((acc, item) => acc + item.precio * item.cantidad, 0);
  const descuentos = [];

  // Oferta 1: 20% de descuento en todos los Vinilos
  const descVinilos = carrito
    .filter((item) => item.categoria === 'vinilo')
    .reduce((acc, item) => acc + item.precio * item.cantidad * 0.20, 0);

  if (descVinilos > 0) {
    descuentos.push({
      texto: '20% de descuento en Vinilos',
      monto: descVinilos
    });
  }

  // Oferta 2: 2x1 en Casetes
  let desc2x1 = 0;
  carrito
    .filter((item) => item.categoria === 'casete' && item.cantidad >= 2)
    .forEach((item) => {
      const gratis = Math.floor(item.cantidad / 2);
      desc2x1 += gratis * item.precio;
    });

  if (desc2x1 > 0) {
    descuentos.push({
      texto: 'Promo 2×1 en Casetes',
      monto: desc2x1
    });
  }

  // Oferta 3: 10% adicional si el subtotal con promos >= $1,000 MXN
  const subtotalConPromos = subtotal - descVinilos - desc2x1;
  let descMontoMinimo = 0;
  if (subtotalConPromos >= 1000) {
    descMontoMinimo = subtotalConPromos * 0.10;
    descuentos.push({
      texto: '10% adicional por compra mínima de $1,000 MXN',
      monto: descMontoMinimo
    });
  }

  const descuentoTotal = descVinilos + desc2x1 + descMontoMinimo;
  const total = Math.max(0, subtotal - descuentoTotal);

  return { subtotal, descuentos, descuentoTotal, total };
}

function renderizarCarrito() {
  const totalArticulos = carrito.reduce((acc, item) => acc + item.cantidad, 0);
  contadorNav.textContent = totalArticulos;

  if (carrito.length === 0) {
    contenedorCarrito.innerHTML = '<p class="carrito-vacio">Aún no has agregado productos al carrito.</p>';
    subtotalEl.textContent = '$0.00 MXN';
    detalleDescuentosEl.innerHTML = '';
    totalEl.textContent = '$0.00 MXN';
    btnConfirmar.disabled = true;
    return;
  }

  contenedorCarrito.innerHTML = '';
  carrito.forEach((item) => {
    const fila = document.createElement('div');
    fila.className = 'carrito-fila';

    fila.innerHTML = `
      <div>
        <strong>${item.artista} - ${item.nombre}</strong><br />
        <small>$${item.precio.toFixed(2)} MXN c/u</small>
      </div>
      <div class="controles-cantidad">
        <button class="btn-cant" aria-label="Disminuir cantidad">-</button>
        <span>${item.cantidad}</span>
        <button class="btn-cant" aria-label="Aumentar cantidad">+</button>
        <button class="btn-quitar">Quitar</button>
      </div>
      <div>
        <strong>$${(item.precio * item.cantidad).toFixed(2)} MXN</strong>
      </div>
    `;

    const [btnMenos, btnMas] = fila.querySelectorAll('.btn-cant');
    const btnQuitar = fila.querySelector('.btn-quitar');

    btnMenos.addEventListener('click', () => cambiarCantidad(item.id, -1));
    btnMas.addEventListener('click', () => cambiarCantidad(item.id, 1));
    btnQuitar.addEventListener('click', () => quitarProducto(item.id));

    contenedorCarrito.appendChild(fila);
  });

  const { subtotal, descuentos, total } = calcularTotales();

  subtotalEl.textContent = `$${subtotal.toFixed(2)} MXN`;
  detalleDescuentosEl.innerHTML = descuentos
    .map((d) => `<div class="linea-resumen"><span>${d.texto}:</span><span>-$${d.monto.toFixed(2)} MXN</span></div>`)
    .join('');
  totalEl.textContent = `$${total.toFixed(2)} MXN`;
  btnConfirmar.disabled = false;
}

btnConfirmar.addEventListener('click', async () => {
  if (carrito.length === 0) return;

  const { subtotal, descuentoTotal, total } = calcularTotales();
  const payload = {
    productos: carrito.map((item) => ({
      nombre: `${item.artista} - ${item.nombre}`,
      cantidad: item.cantidad,
      subtotal: item.precio * item.cantidad
    })),
    subtotal,
    descuentoTotal,
    total
  };

  btnConfirmar.disabled = true;
  estadoCompraEl.style.color = '#f59e0b';
  estadoCompraEl.textContent = 'Procesando compra y enviando notificación a Telegram...';

  try {
    const respuesta = await fetch('/api/comprar', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    const data = await respuesta.json();

    if (respuesta.ok && data.ok) {
      estadoCompraEl.style.color = '#34d399';
      estadoCompraEl.textContent = `✅ ${data.mensaje}`;
      carrito = [];
      renderizarCarrito();
    } else {
      estadoCompraEl.style.color = '#fb7185';
      estadoCompraEl.textContent = `⚠️ ${data.mensaje || 'No se pudo completar la notificación.'}`;
      btnConfirmar.disabled = false;
    }
  } catch (error) {
    estadoCompraEl.style.color = '#fb7185';
    estadoCompraEl.textContent = '❌ Error de conexión con el servidor Node.js.';
    btnConfirmar.disabled = false;
  }
});

renderizarCatalogo();