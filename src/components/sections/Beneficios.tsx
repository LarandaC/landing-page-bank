import {
  BanknoteArrowUp,
  Blend,
  Smartphone,
  UserRoundCheck,
} from "lucide-react";
import { BtnLink } from "../shared/BtnLink";
import { Paragraph } from "../shared/Paragraph";

export const Beneficios = () => {
  return (
    <section id="benefits" className="p-24 px-4 relative">
      <div className="container max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center ">
          <div className="space-y-4 md:row-span-2 text-center md:text-left lg:text-left">
            <p className="text-primary-light/70 font-semibold mb-2">
              Beneficios de nuestro banco digital
            </p>
            <h2 className="text-unique-light text-5xl font-bold ">
              ¿Por qué elegirnos?
            </h2>
            <Paragraph className="text-primary-light">
              Te damos la bienvenida al programa que premia tu lealtad.
            </Paragraph>
            <BtnLink
              href="#"
              text="Crear cuenta"
              className="font-semibold btn-neon border"
            />
          </div>

          <div className="flex flex-col p-2 gap-6 md:col-span-1">
            <div className="glass-nav border border-hover-light/20 p-6">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-full bg-hover-light">
                  <BanknoteArrowUp className="h-6 w-6 text-white" />
                </div>
                <div className="text-left">
                  <h4 className="text-xl text-hover-light font-medium">
                    Tu dinero desde el día uno
                  </h4>
                  <p className="text-primary-light/90 mt-2">
                    Rendimientos automáticos en tu cuenta sin necesidad de
                    invertir. Cada guaraní cuenta y crece.
                  </p>
                </div>
              </div>
            </div>

            <div className="glass-nav border border-hover-light/20 p-6">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-full bg-hover-light">
                  <UserRoundCheck className="h-6 w-6 text-white" />
                </div>
                <div className="text-muted text-left">
                  <h4 className="text-xl text-hover-light font-medium">
                    Control total
                  </h4>
                  <p className="text-primary-light/90 mt-2">
                    Recibí alertas inteligentes para evitar gastos innecesarios
                    y mantener tus finanzas siempre bajo control.
                  </p>
                </div>
              </div>
            </div>

            <div className="glass-nav border border-hover-light/20 p-6">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-full bg-hover-light">
                  <Blend className="h-6 w-6 text-white" />
                </div>
                <div className="text-muted text-left">
                  <h4 className="text-xl text-hover-light font-medium">
                    Exclusividad
                  </h4>
                  <p className="text-primary-light/90 mt-2">
                    Accedé a cashback, descuentos en apps y experiencias solo
                    por usar tu cuenta. Beneficios que se sienten
                  </p>
                </div>
              </div>
            </div>

            <div className="glass-nav border border-hover-light/20 p-6">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-full bg-hover-light">
                  <Smartphone className="h-6 w-6 text-white" />
                </div>
                <div className="text-muted text-left">
                  <h4 className="text-xl text-hover-light font-medium">
                    Gestión 100% digital
                  </h4>
                  <p className="text-primary-light/90 mt-2">
                    Gestiona tu cuenta, tarjeta y pagos desde nuestra app. Sin
                    filas, sin papeles, sin complicaciones.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
