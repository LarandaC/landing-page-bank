interface ProductoProps {
  title: string;
  description: string;
  icon: React.ReactNode;
}

export const Producto = ({ title, description, icon }: ProductoProps) => {
  return (
    <div className="sm:p-6 lg:p-8 bg-white glass-nav border border-hover-light/20 p-6 relative overflow-hidden text-center">
      <div className="p-3 w-max relative mx-auto bg-secondary-light/10 rounded-2xl">
        {icon}
      </div>
      <div className="mt-4 space-y-4 relative">
        <h2 className="text-primary-light text-xl font-semibold"> {title}</h2>
        <p className="text-primary-light/90"> {description}</p>
      </div>
    </div>
  );
};
