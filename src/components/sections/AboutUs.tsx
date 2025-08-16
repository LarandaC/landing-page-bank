import { Paragraph } from "../shared/Paragraph";

export const AboutUs = () => {
  return (
    <section id="about-us" className="p-24 px-4 relative">
      <div className="container mx-auto max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Columna Izquierda */}
          <div className="space-y-4 text-center md:text-left">
            <p className="text-primary-light/90 font-semibold">
              ¿Quiénes somos?
            </p>
            <h2 className="text-5xl font-bold text-primary-light">
              Más que un banco
            </h2>
            <Paragraph className="text-primary-light/90">
              Estamos para transformar la forma en que las personas gestionan su
              dinero.
            </Paragraph>
          </div>

          <div className="space-y-6">
            <div className="glass-nav border border-primary-light/20 p-6">
              <h3 className="text-primary-light font-semibold text-xl">
                Misión
              </h3>
              <p className="text-primary-light/90 mt-2">
                Nacimos con una misión clara: transformar la forma en que las
                personas gestionan su dinero. Creemos en la transparencia, la
                tecnología y el poder de la simplicidad.
              </p>
            </div>
            <div className="glass-nav border border-primary-light/20 p-6">
              <h3 className="text-primary-light font-semibold text-xl">
                Visión
              </h3>
              <p className="text-primary-light/90 mt-2">
                Un futuro donde todos tengan acceso a soluciones financieras
                claras, simples y seguras.
              </p>
            </div>
          </div>

          <div className="space-y-6">
            <div className="glass-nav border border-primary-light/20 p-6">
              <h3 className="text-primary-light font-semibold text-xl">
                Con vos
              </h3>
              <p className="text-primary-light/90 mt-2">
                Cada producto y servicio está pensado para darte control,
                seguridad y libertad financiera.
              </p>
            </div>
            <div className="glass-nav border border-primary-light/20 p-6">
              <h3 className="text-primary-light font-semibold text-xl">
                Disponible
              </h3>
              <p className="text-primary-light/90 mt-2">
                Apertura 100% digital y herramientas inteligentes para que tu
                dinero esté creciendo, protegido y disponible.
              </p>
            </div>
          </div>

          {/* Columna Derecha */}
          <div className="space-y-4 text-center md:text-right">
            <h2 className="text-5xl font-bold text-primary-light">
              Nuestro compromiso es con vos
            </h2>
            <Paragraph className="text-primary-light/90">
              Estamos cuando y donde vos querés.
            </Paragraph>
          </div>
        </div>
      </div>
    </section>
  );
};
