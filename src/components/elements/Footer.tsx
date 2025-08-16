import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react";

const navItems = [
  { name: "Inicio", href: "#" },
  { name: "Beneficios", href: "#benefits" },
  { name: "Productos", href: "#products" },
  { name: "Sobre nosotros", href: "#about-us" },
];

export const Footer = () => {
  return (
    <footer className="pt-12 pb-8 p px-4 relative bg-primary-light text-white">
      <div className="container p-6 max-w-6xl mx-auto ">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 items-start ">
          {/* Logo y descripción */}
          <div className="text-center md:text-left">
            <h1 className="text-white text-4xl font-semibold">Banco</h1>
            <p className="text-white font-light mt-2">
              Tu banco digital, siempre contigo.
            </p>
          </div>

          {/* Nosotros */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Nosotros</h3>
            <ul className="space-y-2">
              {navItems.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    className="text-white/60 hover:text-white transition-colors"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Información útil */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Información útil</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-white/60 hover:text-white">
                  Términos y condiciones
                </a>
              </li>
              <li>
                <a href="#" className="text-white/60 hover:text-white">
                  Política de privacidad
                </a>
              </li>
              <li>
                <a href="#" className="text-white/60 hover:text-white">
                  Tarifas y comisiones
                </a>
              </li>
            </ul>
          </div>

          {/* Ayuda */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Ayuda</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-white/60 hover:text-white">
                  Preguntas frecuentes
                </a>
              </li>
              <li>
                <a href="#" className="text-white/60 hover:text-white">
                  Centro de soporte
                </a>
              </li>
              <li>
                <a href="#" className="text-white/60 hover:text-white">
                  Contacto
                </a>
              </li>
            </ul>
          </div>

          {/* Ubicación */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Ubicación</h3>
            <p className="text-white/60">
              Av. Principal 123, Asunción, Paraguay
            </p>
          </div>
        </div>

        {/* Línea inferior */}
        <div className="border-t border-white/20 mt-10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/60 text-sm text-center md:text-left">
            © {new Date().getFullYear()} Banco. Todos los derechos reservados.
          </p>
          <div className="flex gap-4">
            <a href="#" className="text-white/60 hover:text-white">
              <Facebook size={20} />
            </a>
            <a href="#" className="text-white/60 hover:text-white">
              <Instagram size={20} />
            </a>
            <a href="#" className="text-white/60 hover:text-white">
              <Twitter size={20} />
            </a>
            <a href="#" className="text-white/60 hover:text-white">
              <Linkedin size={20} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
