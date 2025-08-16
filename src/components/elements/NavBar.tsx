import { useState } from "react";
import { Menu, X } from "lucide-react";

const navItems = [
  { name: "Inicio", href: "#" },
  { name: "Beneficios", href: "#benefits" },
  { name: "Productos", href: "#products" },
  { name: "Sobre nosotros", href: "#about-us" },
];

export const NavBar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="absolute inset-x-0 top-0 z-50 py-6">
      <nav className="glass-nav mx-6 md:mx-20 lg:mx-40 px-6 py-3">
        {/* Contenedor principal */}
        <div className="flex items-center justify-between lg:justify-start">
          {/* Logo */}
          <a
            href="/"
            className="text-unique-light text-2xl font-bold tracking-wider"
          >
            BANCO
          </a>

          {/* Botón hamburguesa (solo móvil) */}
          <button
            className="lg:hidden text-primary-light hover:text-hover-light transition"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? (
              <X className="text-hover-light" size={28} />
            ) : (
              <Menu className="text-hover-light" size={28} />
            )}
          </button>

          {/* Menú escritorio */}
          <ul className="hidden lg:flex gap-x-6 text-lg text-primary-light ml-auto">
            {navItems.map((item) => (
              <li key={item.name}>
                <a
                  href={item.href}
                  className="duration-300 font-medium ease-linear block hover:text-hover-light px-4 py-2 hover:bg-white/10 rounded-lg"
                >
                  {item.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Menú móvil */}
        {isOpen && (
          <div className="lg:hidden mt-4 border-t border-white/20 pt-2">
            <ul className="flex flex-col gap-y-4 text-lg text-primary-light">
              {navItems.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    className="block font-medium text-primary-light px-4 rounded-lg hover:text-hover-light transition"
                    onClick={() => setIsOpen(false)}
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </nav>
    </header>
  );
};
