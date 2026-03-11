import { useState, useEffect, useRef } from "react";
import "./App.css";

// ─── Imágenes ─────────────────────────────────────────────────
import logoTJ       from "./assets/img/logotj.png";
import fish1        from "./assets/img/fish1.png";
import fish2        from "./assets/img/fish2.png";
import fish3        from "./assets/img/fish3.png";
import fish4        from "./assets/img/fish4.png";
import fish5        from "./assets/img/fish5.png";
import fish6        from "./assets/img/fish6.png";
import fish7        from "./assets/img/fish7.png";
import fish8        from "./assets/img/fish8.png";
import fish9        from "./assets/img/fish9.png";
import fondoMar     from "./assets/img/fondo-mar.png";
import cevicheMixto from "./assets/img/ceviche-mixto.jpg";
import pulpo        from "./assets/img/pulpo.webp";
import langostinos  from "./assets/img/langostinos.jpg";
import leche        from "./assets/img/leche.webp";
import experiencie  from "./assets/img/experiencie.webp";
import chef         from "./assets/img/chef.jpg";
import comienzos    from "./assets/img/comienzos.jpg";
import inspiracion  from "./assets/img/inspiracion.webp";
import futuro       from "./assets/img/futuro.jpg";
import combo1       from "./assets/img/combo1.jpg";
import combo2       from "./assets/img/combo2.jpg";
import parihuela    from "./assets/img/parihuela.jpg";
import jalea        from "./assets/img/jalea.webp";
import trucha       from "./assets/img/trucha.avif";
import tilapia      from "./assets/img/tilapia.jpg";
import mariscos     from "./assets/img/mariscos.png";
import chicha       from "./assets/img/chicha.jpg";
import camu         from "./assets/img/camu-camu.jpg";
import maracuya     from "./assets/img/maracuya.jpg";
import lomonada     from "./assets/img/lomonada.webp";
import cecina       from "./assets/img/cecina.jpg";

// ─── Datos menú ───────────────────────────────────────────────
const menuData = [
  {
    categoria: "🦐 Ceviches & Tiraditos",
    items: [
      { nombre:"Ceviche Mixto",        img:cevicheMixto, precio:28, desc:"Pescado, camarones y pulpo marinados en limón y ají amarillo." },
      { nombre:"Pulpo al Olivo",        img:pulpo,        precio:42, desc:"Pulpo suave con crema de aceitunas negras y papas sancochadas." },
      { nombre:"Langostinos al Ajillo", img:langostinos,  precio:45, desc:"Langostinos jumbo saltados con ajo dorado y limón.", tag:"Popular" },
      { nombre:"Leche de Tigre",        img:leche,        precio:15, desc:"El corazón del ceviche — shot intenso de mariscos." },
    ],
  },
  {
    categoria: "🐟 Pescados & Mariscos",
    items: [
      { nombre:"Parihuela",           img:parihuela,  precio:38, desc:"Sopa de mariscos con pescado y especias peruanas." },
      { nombre:"Jalea Mixta",         img:jalea,      precio:35, desc:"Mariscos apanados y fritos con yuca y salsa criolla.", tag:"Especial" },
      { nombre:"Trucha a la Plancha", img:trucha,     precio:30, desc:"Trucha fresca a la plancha con papas y ensalada." },
      { nombre:"Tilapia Frita",       img:tilapia,    precio:28, desc:"Tilapia entera crocante con arroz y ensalada." },
      { nombre:"Arroz con Mariscos",  img:mariscos,   precio:32, desc:"Arroz cremoso con variedad de mariscos frescos." },
    ],
  },
  {
    categoria: "🥩 Platos de la Casa",
    items: [
      { nombre:"Cecina con Tacacho", img:cecina, precio:25, desc:"Plato amazónico: cecina ahumada con tacacho de plátano." },
      { nombre:"Combo Familiar 1",   img:combo1, precio:75, desc:"Para 3–4 personas: ceviche + segundo + bebidas.", tag:"Combo" },
      { nombre:"Combo Familiar 2",   img:combo2, precio:90, desc:"Para 4–5 personas: selección del chef + postres.", tag:"Combo" },
    ],
  },
  {
    categoria: "🍹 Bebidas",
    items: [
      { nombre:"Chicha Morada", img:chicha,   precio:8,  desc:"Refrescante chicha morada artesanal." },
      { nombre:"Camu Camu",     img:camu,     precio:10, desc:"Jugo de camu camu amazónico." },
      { nombre:"Limonada",      img:lomonada, precio:8,  desc:"Limonada artesanal con menta y azúcar." },
      { nombre:"Maracuyá",      img:maracuya, precio:9,  desc:"Jugo natural de maracuyá recién exprimido." },
    ],
  },
];

const allItems = menuData.flatMap(s => s.items);

const experienciasData = [
  { icon:"🎸", titulo:"Música en Vivo",    desc:"Viernes y sábados con música criolla y jazz marino." },
  { icon:"👨‍🍳", titulo:"Clases de Cocina", desc:"Domingos: aprende a preparar ceviches auténticos." },
  { icon:"🍾", titulo:"Maridaje & Piscos",  desc:"Miércoles de cata guiada: pisco + sabor del mar." },
  { icon:"🎉", titulo:"Eventos Privados",   desc:"Salones privados con menú personalizado." },
  { icon:"🌊", titulo:"Mesa del Chef",      desc:"7 tiempos con el chef. Solo 8 cupos por noche." },
  { icon:"📸", titulo:"Brunch Fotográfico", desc:"Últimos domingos del mes: sesión + brunch marino." },
];

const historiaTimeline = [
  { year:"2015", img:comienzos,   titulo:"Los Comienzos",           texto:"Nació TJ Cevichería en Moyobamba con la visión de llevar los sabores del Pacífico a la Amazonía peruana." },
  { year:"2018", img:inspiracion, titulo:"Creciendo con el Mar",    texto:"Lanzamos el programa de pesca sostenible trabajando directamente con pescadores locales." },
  { year:"2021", img:chef,        titulo:"Ceviches de Autor",       texto:"Fusionamos ingredientes amazónicos con técnicas marinas para crear nuestra línea exclusiva." },
  { year:"2024", img:futuro,      titulo:"Reconocimiento Nacional", texto:"Premiados como mejor cevichería del norte de Perú por la Guía Gastronómica Nacional 2024." },
];

// ─── CARRITO ──────────────────────────────────────────────────
function useCart() {
  const [cart, setCart] = useState([]);

  const addItem = (item) => {
    setCart(prev => {
      const exists = prev.find(i => i.nombre === item.nombre);
      if (exists) return prev.map(i => i.nombre === item.nombre ? {...i, qty: i.qty+1} : i);
      return [...prev, {...item, qty:1}];
    });
  };

  const removeItem = (nombre) => setCart(prev => prev.filter(i => i.nombre !== nombre));

  const updateQty = (nombre, delta) => {
    setCart(prev => prev
      .map(i => i.nombre === nombre ? {...i, qty: i.qty + delta} : i)
      .filter(i => i.qty > 0)
    );
  };

  const total = cart.reduce((s,i) => s + i.precio * i.qty, 0);
  const count = cart.reduce((s,i) => s + i.qty, 0);

  return { cart, addItem, removeItem, updateQty, total, count };
}

// ─── MODAL CARRITO ────────────────────────────────────────────
function CartModal({ cart, removeItem, updateQty, total, onClose }) {
  const [step, setStep]       = useState("cart"); // cart | payment | success
  const [metodo, setMetodo]   = useState("");
  const [paying, setPaying]   = useState(false);

  const metodos = [
    { id:"yape",    label:"Yape",              icon:"💜" },
    { id:"plin",    label:"Plin",              icon:"🔵" },
    { id:"debito",  label:"Tarjeta de Débito", icon:"💳" },
    { id:"credito", label:"Tarjeta de Crédito",icon:"💳" },
    { id:"efectivo",label:"Efectivo",          icon:"💵" },
  ];

  const pagar = () => {
    if (!metodo) return;
    setPaying(true);
    setTimeout(() => { setPaying(false); setStep("success"); }, 2000);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={e => e.stopPropagation()}>

        {/* ── STEP: CARRITO ── */}
        {step === "cart" && (
          <>
            <div className="modal-header">
              <h2>🛒 Tu Pedido</h2>
              <button className="modal-close" onClick={onClose}>✕</button>
            </div>

            {cart.length === 0 ? (
              <div className="cart-empty">
                <span>🍽️</span>
                <p>Tu carrito está vacío</p>
              </div>
            ) : (
              <>
                <div className="cart-items">
                  {cart.map((item,i) => (
                    <div key={i} className="cart-item">
                      <img src={item.img} alt={item.nombre} />
                      <div className="cart-item-info">
                        <span className="cart-item-name">{item.nombre}</span>
                        <span className="cart-item-price">S/ {item.precio}</span>
                      </div>
                      <div className="cart-qty">
                        <button onClick={() => updateQty(item.nombre, -1)}>−</button>
                        <span>{item.qty}</span>
                        <button onClick={() => updateQty(item.nombre, +1)}>+</button>
                      </div>
                      <button className="cart-remove" onClick={() => removeItem(item.nombre)}>🗑️</button>
                    </div>
                  ))}
                </div>
                <div className="cart-total">
                  <span>Total</span>
                  <span className="total-amount">S/ {total.toFixed(2)}</span>
                </div>
                <button className="btn-gold btn-block" onClick={() => setStep("payment")}>
                  Ir a pagar →
                </button>
              </>
            )}
          </>
        )}

        {/* ── STEP: PAGO ── */}
        {step === "payment" && (
          <>
            <div className="modal-header">
              <button className="modal-back" onClick={() => setStep("cart")}>← Volver</button>
              <h2>💰 Método de Pago</h2>
              <button className="modal-close" onClick={onClose}>✕</button>
            </div>

            <p className="pay-subtitle">Total a pagar: <strong>S/ {total.toFixed(2)}</strong></p>

            <div className="pay-methods">
              {metodos.map(m => (
                <button
                  key={m.id}
                  className={`pay-method ${metodo===m.id?"selected":""}`}
                  onClick={() => setMetodo(m.id)}
                >
                  <span className="pay-icon">{m.icon}</span>
                  <span>{m.label}</span>
                  {metodo===m.id && <span className="pay-check">✓</span>}
                </button>
              ))}
            </div>

            {metodo === "yape" && (
              <div className="pay-info yape-info">
                <p>📱 Yapea al número: <strong>+51 999 999 999</strong></p>
                <p>Concepto: <strong>TJ Cevichería - Pedido</strong></p>
              </div>
            )}
            {metodo === "plin" && (
              <div className="pay-info plin-info">
                <p>📱 Plínea al número: <strong>+51 999 999 999</strong></p>
                <p>Concepto: <strong>TJ Cevichería - Pedido</strong></p>
              </div>
            )}
            {(metodo === "debito" || metodo === "credito") && (
              <div className="pay-info card-info">
                <input className="pay-input" placeholder="Número de tarjeta" maxLength={19} />
                <div className="pay-row">
                  <input className="pay-input" placeholder="MM/AA" maxLength={5} />
                  <input className="pay-input" placeholder="CVV" maxLength={3} />
                </div>
                <input className="pay-input" placeholder="Nombre en la tarjeta" />
              </div>
            )}
            {metodo === "efectivo" && (
              <div className="pay-info">
                <p>💵 Paga al momento de recibir tu pedido en el local.</p>
              </div>
            )}

            <button
              className={`btn-gold btn-block ${!metodo?"btn-disabled":""}`}
              onClick={pagar}
              disabled={!metodo || paying}
            >
              {paying ? "Procesando..." : "Confirmar Pago"}
            </button>
          </>
        )}

        {/* ── STEP: ÉXITO ── */}
        {step === "success" && (
          <div className="pay-success">
            <div className="success-check">✅</div>
            <h2>¡Pedido Confirmado!</h2>
            <p>Tu pedido ha sido registrado. Pronto estará listo.</p>
            <p className="success-total">Total pagado: <strong>S/ {total.toFixed(2)}</strong></p>
            <button className="btn-gold" onClick={onClose}>Cerrar</button>
          </div>
        )}

      </div>
    </div>
  );
}

// ─── PECES ────────────────────────────────────────────────────
function FishBg() {
  const imgs = [fish1,fish2,fish3,fish4,fish5,fish6,fish7,fish8,fish9];
  const cfg  = [
    { top:"15%", anim:"swim-right", dur:"20s", delay:"0s"  },
    { top:"30%", anim:"swim-left",  dur:"24s", delay:"3s"  },
    { top:"45%", anim:"swim-right", dur:"18s", delay:"7s"  },
    { top:"60%", anim:"swim-left",  dur:"26s", delay:"1s"  },
    { top:"75%", anim:"swim-right", dur:"22s", delay:"5s"  },
    { top:"25%", anim:"swim-left",  dur:"21s", delay:"9s"  },
    { top:"50%", anim:"swim-right", dur:"27s", delay:"2s"  },
    { top:"70%", anim:"swim-left",  dur:"23s", delay:"6s"  },
    { top:"85%", anim:"swim-right", dur:"25s", delay:"4s"  },
  ];
  return (
    <div className="fish-layer" aria-hidden="true">
      {cfg.map((c,i) => (
        <img key={i} src={imgs[i]} className="fish" alt=""
          style={{ top:c.top, animationName:c.anim, animationDuration:c.dur,
                   animationDelay:c.delay, animationTimingFunction:"ease-in-out",
                   animationIterationCount:"infinite" }}
        />
      ))}
    </div>
  );
}

// ─── NAVBAR ───────────────────────────────────────────────────
function Navbar({ page, setPage, cartCount, onCartOpen }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);
  const go = p => e => { e.preventDefault(); setPage(p); window.scrollTo(0,0); };

  return (
    <header className={`navbar ${scrolled?"scrolled":""}`}>
      <a href="#" className="logo" onClick={go("home")}>
        <img src={logoTJ} alt="TJ Logo" />
        <p>Sabores del Mar</p>
      </a>
      <nav>
        <a href="#" className={page==="home"?"active":""} onClick={go("home")}>Inicio</a>
        <a href="#" className={page==="historia"?"active":""} onClick={go("historia")}>Nuestra Historia</a>
        <a href="#" className={page==="menu"?"active":""} onClick={go("menu")}>El Menú</a>
        <a href="#" className={page==="experiencias"?"active":""} onClick={go("experiencias")}>Experiencias</a>
        <a href="#" className="btn-reserva" onClick={go("reservas")}><span>Reservas</span></a>
        <button className="cart-btn" onClick={onCartOpen} aria-label="Carrito">
          🛒
          {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
        </button>
      </nav>
    </header>
  );
}

// ─── SVG ICONS ────────────────────────────────────────────────
const IconFacebook = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
  </svg>
);
const IconTwitter = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22">
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/>
  </svg>
);
const IconInstagram = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="22" height="22">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
  </svg>
);
const IconWhatsApp = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/>
  </svg>
);
const IconPhone = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="18" height="18">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.61 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9.91a16 16 0 0 0 6.06 6.06l.86-.86a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
  </svg>
);
const IconMail = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="18" height="18">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
    <polyline points="22,6 12,13 2,6"/>
  </svg>
);
const IconPin = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="18" height="18">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
    <circle cx="12" cy="10" r="3"/>
  </svg>
);
const IconClock = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="18" height="18">
    <circle cx="12" cy="12" r="10"/>
    <polyline points="12 6 12 12 16 14"/>
  </svg>
);

// ─── FOOTER ───────────────────────────────────────────────────
function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="social-col">
          <h3>Síguenos</h3>
          <div className="social">
            <a href="https://facebook.com"  aria-label="Facebook"  target="_blank" rel="noreferrer" className="social-fb"><IconFacebook /></a>
            <a href="https://twitter.com"   aria-label="Twitter"   target="_blank" rel="noreferrer" className="social-tw"><IconTwitter /></a>
            <a href="https://instagram.com" aria-label="Instagram" target="_blank" rel="noreferrer" className="social-ig"><IconInstagram /></a>
            <a href="https://wa.me/51999999999" aria-label="WhatsApp" target="_blank" rel="noreferrer" className="social-wa"><IconWhatsApp /></a>
          </div>
        </div>
        <div className="contacto">
          <h3>Contacto</h3>
          <p><IconPhone /> +51 999 999 999</p>
          <p><IconMail /> contacto@tjcevicheria.com</p>
        </div>
        <div className="direccion">
          <h3>Encuéntranos</h3>
          <p><IconPin /> Moyobamba, San Martín – Perú</p>
          <p><IconClock /> Lunes a Domingo: 9:00 AM – 10:00 PM</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2026 TJ Cevichería · Todos los derechos reservados</p>
      </div>
    </footer>
  );
}

// ─── OWL CAROUSEL (auto-infinite, smooth) ────────────────────
function OwlCarousel({ items, onAdd }) {
  const CARD_W   = 254; // px por card
  const VISIBLE  = 3;
  const trackRef = useRef(null);
  const [offset, setOffset]   = useState(0);
  const [trans,  setTrans]    = useState(true);
  const autoRef  = useRef(null);

  // Clonamos al inicio y al final para loop infinito
  const cloned = [...items.slice(-VISIBLE), ...items, ...items.slice(0, VISIBLE)];
  const START  = VISIBLE; // índice real de inicio

  const [pos, setPos] = useState(START);

  const slideTo = (next, animate = true) => {
    setTrans(animate);
    setPos(next);
  };

  // Autoplay
  useEffect(() => {
    autoRef.current = setInterval(() => slideTo(pos + 1), 3200);
    return () => clearInterval(autoRef.current);
  }, [pos]);

  // Loop jump (sin animación)
  const onTransEnd = () => {
    if (pos >= items.length + VISIBLE) {
      slideTo(VISIBLE, false);
    } else if (pos <= VISIBLE - 1) {
      slideTo(items.length + VISIBLE - 1, false);
    }
  };

  const prev = () => { clearInterval(autoRef.current); slideTo(pos - 1); };
  const next = () => { clearInterval(autoRef.current); slideTo(pos + 1); };

  const realIndex = ((pos - VISIBLE) % items.length + items.length) % items.length;

  return (
    <div className="owl-wrap">
      <button className="owl-arrow owl-prev" onClick={prev}>&#8249;</button>

      <div className="owl-viewport">
        <div
          ref={trackRef}
          className="owl-track"
          style={{
            transform: `translateX(${-(pos * CARD_W) + (VISIBLE - 1) / 2 * CARD_W}px)`,
            transition: trans ? "transform 0.55s cubic-bezier(0.25,0.46,0.45,0.94)" : "none",
          }}
          onTransitionEnd={onTransEnd}
        >
          {cloned.map((d, i) => {
            const isCenter = i === pos;
            return (
              <div key={i} className={`owl-item card ${isCenter ? "card-active" : "card-inactive"}`}>
                <span className="numero">#{(i - VISIBLE) % items.length < 0
                  ? items.length + ((i - VISIBLE) % items.length) + 1
                  : ((i - VISIBLE) % items.length) + 1}</span>
                <img src={d.img} alt={d.nombre} />
                <h3>{d.nombre}</h3>
                <p>{d.desc}</p>
                <button onClick={() => onAdd(d)}><span>🛒 Agregar</span></button>
              </div>
            );
          })}
        </div>
      </div>

      <button className="owl-arrow owl-next" onClick={next}>&#8250;</button>

      <div className="owl-dots">
        {items.map((_,i) => (
          <span key={i}
            className={`owl-dot ${realIndex===i?"active":""}`}
            onClick={() => { clearInterval(autoRef.current); slideTo(i + VISIBLE); }}
          />
        ))}
      </div>
    </div>
  );
}

// ─── HOME ─────────────────────────────────────────────────────
function HomePage({ addItem }) {
  const dishes = [
    { num:1, nombre:"CEVICHE TRADICIONAL", desc:"Fresco pescado marinado con limón y ají.", img:cevicheMixto, precio:28 },
    { num:2, nombre:"PULPO AL OLIVO",       desc:"Pulpo suave acompañado con crema de aceitunas.", img:pulpo, precio:42 },
    { num:3, nombre:"TIRADITO CÍTRICO",     desc:"Pescado fresco con salsa cítrica especial.", img:langostinos, precio:30 },
    { num:4, nombre:"LECHE DE TIGRE",       desc:"Leche de tigre delicioso y exquisito.", img:leche, precio:15 },
  ];

  return (
    <div className="page">
      <FishBg />
      <section className="hero">
        <h1>SABORES QUE FLUYEN</h1>
        <p>Ceviches de Autor, Pesca Sostenible, Mar en Vivo.</p>
        <OwlCarousel items={dishes} onAdd={addItem} />
      </section>
      <Footer />
    </div>
  );
}

// ─── HISTORIA ─────────────────────────────────────────────────
function HistoriaPage() {
  return (
    <div className="page inner-page">
      <FishBg />
      <div className="inner-hero">
        <h1>Nuestra <em>Historia</em></h1>
        <p>Una historia de pasión, mar y tradición nacida en el corazón de la Amazonía peruana.</p>
      </div>
      <section className="timeline-section">
        {historiaTimeline.map((t,i) => (
          <div key={i} className={`tl-row ${i%2===0?"tl-left":"tl-right"}`}>
            <div className="tl-img"><img src={t.img} alt={t.titulo} /></div>
            <div className="tl-center">
              <div className="tl-dot" />
              {i < historiaTimeline.length-1 && <div className="tl-bar" />}
            </div>
            <div className="tl-content">
              <span className="tl-year">{t.year}</span>
              <h3>{t.titulo}</h3>
              <p>{t.texto}</p>
            </div>
          </div>
        ))}
      </section>
      <section className="values-section">
        {[
          {emoji:"♻️",titulo:"Pesca Sostenible",    texto:"Con proveedores que respetan los ecosistemas marinos."},
          {emoji:"📜",titulo:"Recetas Auténticas",   texto:"Honramos la tradición culinaria peruana con toques de autor."},
          {emoji:"🌿",titulo:"Ingredientes Frescos", texto:"Todo llega diariamente de nuestros proveedores de confianza."},
          {emoji:"❤️",titulo:"Pasión por el Mar",    texto:"Somos más que un restaurante — somos una experiencia oceánica."},
        ].map((v,i)=>(
          <div key={i} className="value-card">
            <span className="v-icon">{v.emoji}</span>
            <h3>{v.titulo}</h3>
            <p>{v.texto}</p>
          </div>
        ))}
      </section>
      <Footer />
    </div>
  );
}

// ─── MENÚ ──────────────────────────────────────────────────────
function MenuPage({ addItem }) {
  return (
    <div className="page inner-page">
      <FishBg />
      <div className="inner-hero">
        <h1>El <em>Menú</em></h1>
        <p>Descubre nuestra variedad de ceviches, tiraditos, pulpo al olivo y muchas delicias más.</p>
      </div>
      {menuData.map((sec,si) => (
        <section key={si} className="menu-section">
          <h2 className="menu-cat-title">{sec.categoria}</h2>
          <div className="menu-grid">
            {sec.items.map((item,ii) => (
              <div key={ii} className="menu-card">
                <div className="menu-card-img-wrap">
                  <img src={item.img} alt={item.nombre} />
                  {item.tag && <span className="menu-badge">{item.tag}</span>}
                </div>
                <div className="menu-card-body">
                  <div className="menu-card-top">
                    <h3>{item.nombre}</h3>
                    <span className="menu-price">S/ {item.precio}</span>
                  </div>
                  <p>{item.desc}</p>
                  <button className="btn-add-cart" onClick={() => addItem(item)}>
                    🛒 Agregar al carrito
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      ))}
      <Footer />
    </div>
  );
}

// ─── EXPERIENCIAS ─────────────────────────────────────────────
function ExperienciasPage() {
  return (
    <div className="page inner-page">
      <FishBg />
      <div className="exp-hero" style={{backgroundImage:`url(${experiencie})`}}>
        <div className="exp-hero-overlay">
          <h1>Nuestras <em>Experiencias</em></h1>
          <p>Vive momentos únicos: eventos en vivo, clases de cocina, degustaciones y maridajes.</p>
        </div>
      </div>
      <div className="exp-grid">
        {experienciasData.map((e,i) => (
          <div key={i} className="exp-card">
            <span className="exp-icon">{e.icon}</span>
            <h3>{e.titulo}</h3>
            <p>{e.desc}</p>
          </div>
        ))}
      </div>
      <Footer />
    </div>
  );
}

// ─── RESERVAS ─────────────────────────────────────────────────
function ReservasPage() {
  const [form, setForm]       = useState({nombre:"",fecha:"",hora:"",personas:""});
  const [success, setSuccess] = useState(false);
  const handle = e => setForm(f => ({...f,[e.target.name]:e.target.value}));
  const submit = e => {
    e.preventDefault(); setSuccess(true);
    setForm({nombre:"",fecha:"",hora:"",personas:""});
    setTimeout(() => setSuccess(false), 5000);
  };
  return (
    <div className="page inner-page">
      <FishBg />
      <div className="inner-hero">
        <h1>Haz tu <em>Reserva</em></h1>
        <p>Reserva tu mesa fácilmente con nuestro formulario.</p>
      </div>
      <div className="reservas-wrap">
        <form className="reservas-form" onSubmit={submit} noValidate>
          <div className="form-group">
            <label>Nombre completo</label>
            <input type="text" name="nombre" placeholder="Tu nombre..." value={form.nombre} onChange={handle} required />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Fecha</label>
              <input type="date" name="fecha" value={form.fecha} onChange={handle} required />
            </div>
            <div className="form-group">
              <label>Hora</label>
              <input type="time" name="hora" value={form.hora} onChange={handle} required />
            </div>
          </div>
          <div className="form-group">
            <label>Número de personas</label>
            <input type="number" name="personas" placeholder="¿Cuántos son?" min="1" max="20" value={form.personas} onChange={handle} required />
          </div>
          <button type="submit" className="btn-submit-reserva"><span>Confirmar Reserva</span></button>
        </form>
        {success && <div className="success-msg">✅ ¡Reserva confirmada! Te esperamos en TJ Cevichería.</div>}
      </div>
      <Footer />
    </div>
  );
}

// ─── APP ──────────────────────────────────────────────────────
export default function App() {
  const [page, setPage]         = useState("home");
  const [cartOpen, setCartOpen] = useState(false);
  const { cart, addItem, removeItem, updateQty, total, count } = useCart();

  const pages = {
    home:         <HomePage addItem={addItem} />,
    historia:     <HistoriaPage />,
    menu:         <MenuPage addItem={addItem} />,
    experiencias: <ExperienciasPage />,
    reservas:     <ReservasPage />,
  };

  return (
    <>
      <link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@400;700&family=Playfair+Display:ital,wght@0,700;0,900;1,700&family=Poppins:wght@300;400;600;700&display=swap" rel="stylesheet" />
      <div className="bg-fondo" style={{backgroundImage:`url(${fondoMar})`}} aria-hidden="true" />
      <Navbar page={page} setPage={setPage} cartCount={count} onCartOpen={() => setCartOpen(true)} />
      {pages[page]}
      {cartOpen && (
        <CartModal
          cart={cart} removeItem={removeItem}
          updateQty={updateQty} total={total}
          onClose={() => setCartOpen(false)}
        />
      )}
    </>
  );
}
