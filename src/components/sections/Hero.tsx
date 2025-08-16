import { BtnLink } from "../shared/BtnLink";
import { Paragraph } from "../shared/Paragraph";

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-4 p-24">
      <div className="container max-w-4xl mx-auto text-center z-10">
        {/* Fondo de gradiente */}
        <div className="absolute w-full lg:w-1/2 inset-y-0 lg:right-0">
          <span className="bg-blue-500 absolute top-20 right-[135%] h-64 w-64 rounded-full opacity-10 blur-[100px] filter"></span>
          <span className="bg-blue-700 absolute top-[40%] right-[140%] h-80 w-80 rounded-full opacity-10 blur-[120px] filter"></span>
          <span className="bg-blue-600 absolute bottom-[20%] left-[50%] h-72 w-72 rounded-full opacity-15 blur-[100px] filter"></span>
        </div>

        <div className="space-y-6">
          <h1 className="text-5xl lg:text-6xl font-bold text-primary">
            Tu banco digital,
            <span className="text-unique mt-2 pb-4 block">
              seguro y sin complicaciones
            </span>
          </h1>
          <Paragraph className="mt-4 text-base">
            Abre tu cuenta en minutos. Sin comisiones, sin papeleo.
          </Paragraph>
          <div className="mt-8 w-full flex justify-center max-w-md mx-auto ">
            <BtnLink
              href="#cta"
              text="¡Quiero mi cuenta ahora!"
              className="font-semibold btn-neon border"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
