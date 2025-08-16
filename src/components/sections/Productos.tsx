import { Producto } from "../cards/Producto";
import {
  Award,
  Banknote,
  BanknoteArrowDown,
  BookUser,
  CreditCard,
  Rotate3D,
} from "lucide-react";

const productos = [
  {
    title: "Cuenta de ahorro",
    description: "Ahorrá con libertad y obtené rendimientos diarios.",
    icon: <Award className="h-6 w-6 text-primary-light" />,
  },
  {
    title: "Cuenta corriente",
    description: "Ideal para transacciones diarias. Gestión desde la app.",
    icon: <BookUser className="h-6 w-6 text-primary-light" />,
  },
  {
    title: "Tarjeta de débito y crédito",
    description:
      "Comprá en todo el mundo, física o virtual. Control total desde tu celular.",
    icon: <CreditCard className="h-6 w-6 text-primary-light" />,
  },
  {
    title: "Préstamos",
    description:
      "Solicitá desde la app y recibí el dinero en minutos. Sin trámites innecesarios.",
    icon: <Banknote className="h-6 w-6 text-primary-light" />,
  },
  {
    title: "Inversiones",
    description:
      "Plazos fijos, fondos mutuos y opciones flexibles para hacer crecer tu dinero",
    icon: <BanknoteArrowDown className="h-6 w-6 text-primary-light" />,
  },
  {
    title: "Cambios de divisas online",
    description:
      "Comprá y vendé dólares, euros y más desde tu cuenta, con tasas competitivas.",
    icon: <Rotate3D className="h-6 w-6 text-primary-light" />,
  },
];

export const Productos = () => {
  return (
    <section id="products" className="bg-body p-24 px-4 relative">
      <div className="container max-w-6xl mx-auto">
        <div className="text-center space-y-6">
          <h1 className="text-primary-light text-5xl font-bold">
            Nuestros productos
          </h1>
          <p className="text-primary-light">
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Suscipit,
            necessitatibus ipsam eum quas ex, inventore commodi dignissimos
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-8">
          {productos.map((producto, key) => (
            <Producto
              key={key}
              title={producto.title}
              description={producto.description}
              icon={producto.icon}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
