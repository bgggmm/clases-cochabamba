import { useState } from "react";

const materias = [
  {
    nombre: "Matemáticas",
    temas: [
      // SECUNDARIA
      "Aritmética básica",
      "Fracciones, decimales y porcentajes",
      "Potencias y raíces",
      "Álgebra básica",
      "Ecuaciones lineales",
      "Sistemas de ecuaciones",
      "Geometría plana",
      "Áreas y perímetros",

      // PREUNIVERSITARIO
      "Funciones",
      "Ecuaciones cuadráticas",
      "Trigonometría",
      "Logaritmos",
      "Geometría analítica",
      "Probabilidad y estadística",

      // UNIVERSIDAD
      "Límites",
      "Derivadas",
      "Integrales básicas",
    ],
  },

  {
    nombre: "Física",
    temas: [
      // SECUNDARIA
      "Magnitudes y unidades",
      "Movimiento rectilíneo (MRU y MRUV)",
      "Leyes de Newton",
      "Fuerza y fricción",

      // PREUNIVERSITARIO
      "Trabajo, energía y potencia",
      "Movimiento circular",
      "Gravitación universal",
      "Ondas y sonido",
      "Electricidad básica",

      // UNIVERSIDAD
      "Electromagnetismo básico",
      "Cinemática avanzada",
      "Dinámica de partículas",
    ],
  },

  {
    nombre: "Química",
    temas: [
      // SECUNDARIA
      "Materia y estados",
      "Estructura atómica",
      "Tabla periódica",
      "Enlaces químicos",

      // PREUNIVERSITARIO
      "Reacciones químicas",
      "Estequiometría",
      "Soluciones",
      "Ácidos y bases",
      "Redox",

      // UNIVERSIDAD
      "Química orgánica básica",
      "Equilibrio químico",
      "Cinética química",
    ],
  },

  {
    nombre: "Apoyo escolar",
    temas: [
      "Comprensión lectora",
      "Ortografía y gramática",
      "Redacción de textos",
      "Técnicas de estudio",
      "Tareas dirigidas",
      "Preparación de exámenes",
      "Organización del tiempo",
      "Apoyo en todas las materias",
    ],
  },
];
export default function App() {
  const [form, setForm] = useState({ nombre: "", mensaje: "" });
  const [open, setOpen] = useState(null);
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const enviarWhatsApp = () => {
    if (!form.nombre || !form.mensaje) {
      alert("Por favor completa los campos");
      return;
    }

    const numero = "59179323062"; // cambia tu número real
    const texto = `Hola, soy ${form.nombre}. ${form.mensaje}`;
    const url = `https://wa.me/${numero}?text=${encodeURIComponent(texto)}`;
    window.open(url, "_blank");
  };


  return (

    <div className="min-h-screen bg-slate-50 text-slate-700 scroll-smooth">
      <nav className="fixed top-0 left-0 w-full bg-white/80 backdrop-blur-md shadow-sm z-50 border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-6 py-3 flex justify-between items-center">

          {/* LOGO */}
          <h1 className="font-bold text-emerald-900 text-lg">
            ProClases
          </h1>

          {/* LINKS */}
          <div className="hidden md:flex gap-6 text-sm font-medium">
            <a href="#inicio" className="hover:text-emerald-700">Inicio</a>
            <a href="#materias" className="hover:text-emerald-700">Materias</a>
            <a href="#testimonios" className="hover:text-emerald-700">Opiniones</a>
            <a href="#contacto" className="hover:text-emerald-700">Contacto</a>
          </div>

          {/* CTA */}
          <a
            href="#contacto"
            className="bg-emerald-900 text-white px-4 py-2 rounded-xl text-sm hover:bg-emerald-800 transition"
          >
            Reservar
          </a>

        </div>
      </nav>
      {/* HERO */}
      <header id="inicio" className="relative overflow-hidden bg-gradient-to-br from-emerald-900 via-emerald-800 to-slate-900 text-white text-center py-24 px-6">

        {/* DECORACIÓN DE FONDO */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute w-72 h-72 bg-white rounded-full blur-3xl top-10 left-10"></div>
          <div className="absolute w-72 h-72 bg-white rounded-full blur-3xl bottom-10 right-10"></div>
        </div>

        <div className="relative max-w-4xl mx-auto">

          {/* BADGE PREMIUM */}
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-5 py-2 rounded-full border border-white/20 mb-6">
            <span className="w-2 h-2 bg-green-300 rounded-full animate-pulse"></span>
            <p className="text-sm md:text-base font-medium">
              Clases personalizadas en Cochabamba
            </p>
          </div>

          {/* TITULO */}
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-4">
            Aprende más rápido con
            <span className="block text-green-200">clases particulares premium</span>
          </h1>

          {/* SUBTITULO */}
          <p className="text-lg md:text-xl opacity-90 mb-8 max-w-2xl mx-auto">
            Matemáticas, Física, Química y apoyo escolar con metodología clara,
            práctica y enfocada en resultados reales.
          </p>

          {/* ESTADÍSTICAS */}
          <div className="flex flex-wrap justify-center gap-6 mb-8 text-sm md:text-base">
            <div className="bg-white/10 px-4 py-2 rounded-xl">
              ⚡ Respuesta rápida
            </div>
            <div className="bg-white/10 px-4 py-2 rounded-xl">
              🎯 Método personalizado
            </div>
            <div className="bg-white/10 px-4 py-2 rounded-xl">
              📈 Mejora garantizada
            </div>
          </div>

          {/* CTA BOTÓN */}
          <a
            href="#contacto"
            className="inline-block bg-white text-emerald-600 px-10 py-4 rounded-2xl font-bold shadow-xl hover:scale-105 hover:shadow-2xl transition duration-300"
          >
            Reservar clase ahora
          </a>

          {/* URGENCIA */}
          <p className="mt-5 text-sm opacity-80">
            🟢 Reservas disponibles 24/7 — Respuesta en menos de 10 minutos
          </p>

        </div>
      </header>
      <section className="max-w-5xl mx-auto px-6 py-12 text-slate-600 leading-relaxed">

        <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">
          Clases particulares a domicilio en Cochabamba, Quillacollo, Tiquipaya y Sacaba
        </h2>

        <p>
          Soy profesor de clases particulares a domicilio en Cochabamba especializado en matemáticas, física, química y apoyo escolar.
          Atiendo estudiantes de secundaria, preuniversitario y universidad con métodos personalizados.
        </p>

        <p className="mt-3">
          Si buscas <strong>clases particulares en Cochabamba</strong>, te ayudo a mejorar tus notas rápidamente con explicaciones simples y prácticas.
        </p>

        <p className="mt-3">
          También brindo servicio en <strong>Quillacollo, Tiquipaya y Sacaba</strong>.
        </p>

      </section>
      {/* STATS */}
      <section className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-2 md:grid-cols-4 gap-4 text-center">

        {[
          ["+120", "Estudiantes"],
          ["+8 años", "Experiencia"],
          ["100%", "Personalizado"],
          ["24/7", "Disponibilidad"],
        ].map(([num, label]) => (
          <div key={label} className="bg-white shadow rounded-2xl p-6">
            <h3 className="text-2xl font-bold text-emerald-600">{num}</h3>
            <p className="text-sm text-gray-500">{label}</p>
          </div>
        ))}

      </section>
      {/* SOBRE */}
      <section className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h2 className="text-3xl font-bold mb-4">¿Cómo trabajo?</h2>
          <p className="text-lg leading-relaxed text-gray-600">
            Te ayudo a entender desde lo básico hasta lo avanzado con explicaciones simples,
            ejercicios prácticos y acompañamiento personalizado.
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition">
          <h3 className="font-bold mb-3 text-lg">🔥 Beneficios</h3>
          <ul className="space-y-2 text-gray-700">
            <li>✔ Clases 100% personalizadas</li>
            <li>✔ Explicación fácil y rápida</li>
            <li>✔ Mejora real de notas</li>
            <li>✔ Horarios flexibles</li>
          </ul>
        </div>
      </section>

      {/* MATERIAS */}
      {/* MATERIAS */}
      <section className="bg-gray-100 py-16 px-6">
        <h2 className="text-3xl font-bold text-center mb-10">
          Materias y Temas
        </h2>

        <div className="max-w-5xl mx-auto space-y-4">
          {materias.map((m, index) => (
            <div key={m.nombre} className="bg-white rounded-2xl shadow overflow-hidden">

              {/* HEADER */}
              <button
                onClick={() => setOpen(open === index ? null : index)}
                className="w-full flex justify-between items-center p-5 font-bold text-left"
              >
                {m.nombre}
                <span className="text-xl">
                  {open === index ? "−" : "+"}
                </span>
              </button>

              {/* CONTENIDO */}
              {open === index && (
                <div className="px-5 pb-5">
                  <ul className="grid sm:grid-cols-2 gap-2 text-gray-600">
                    {m.temas.map((t) => (
                      <li
                        key={t}
                        className="bg-gray-50 p-2 rounded-lg hover:bg-gray-100 transition"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

            </div>
          ))}
        </div>
      </section>
      {/**testimonio */}
      <section id="testimonios" className="py-16 px-6 max-w-6xl mx-auto">

        <h2 className="text-3xl font-bold text-center mb-10">
          Lo que dicen los estudiantes
        </h2>

        <div className="grid md:grid-cols-3 gap-6">

          {[
            ["Carlos M.", "Ahora entiendo matemáticas después de años de dificultad."],
            ["Ana R.", "Me ayudó a subir mis notas en física rápidamente."],
            ["Luis P.", "Explica súper claro y con mucha paciencia."],
          ].map(([name, text]) => (
            <div key={name} className="bg-white p-6 rounded-2xl shadow">
              <p className="text-gray-600 mb-4">"{text}"</p>
              <h4 className="font-bold text-emerald-600">{name}</h4>
            </div>
          ))}

        </div>
      </section>
      {/* PRECIO */}
      <section className="max-w-4xl mx-auto text-center py-16 px-6">
        <h2 className="text-3xl font-bold mb-4">Precio de las clases a domicilio</h2>
        <p className="text-xl">
          Desde <span className="text-green-600 font-bold">Bs. 100</span> por hora
        </p>
        <p className="text-gray-500 mt-2">
          Descuentos por paquetes mensuales
        </p>
      </section>

      {/* CONTACTO */}
      <section id="contacto" className="bg-white py-16 px-6">
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-10 items-center">

          <div>
            <h2 className="text-3xl font-bold mb-4">Reserva tu clase</h2>
            <p className="text-gray-600">
              Escríbeme y te respondo en menos de 10 minutos 📲
            </p>
          </div>

          <div className="space-y-3">
            <input
              type="text"
              name="nombre"
              placeholder="Tu nombre"
              value={form.nombre}
              onChange={handleChange}
              className="w-full p-3 border rounded-xl"
            />

            <textarea
              name="mensaje"
              placeholder="¿Qué necesitas aprender?"
              value={form.mensaje}
              onChange={handleChange}
              className="w-full p-3 border rounded-xl"
            />

            <button
              onClick={enviarWhatsApp}
              className="w-full bg-green-500 text-white py-3 rounded-xl font-bold hover:bg-green-600 transition"
            >
              Enviar por WhatsApp
            </button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-gray-900 text-white text-center py-6">
        © 2026 Clases Particulares - Cochabamba
      </footer>

      {/* BOTÓN FLOTANTE WHATSAPP */}
      <a
        href="https://wa.me/59179323062"
        target="_blank"
        className="fixed bottom-5 right-5 bg-green-500 text-white px-5 py-3 rounded-full shadow-lg hover:scale-110 transition flex items-center gap-2 animate-bounce"
      >
        💬 WhatsApp
      </a>
    </div>
  );
}