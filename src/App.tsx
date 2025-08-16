import { Hero } from "./components/sections/Hero";
import { Layout } from "./components/shared/Layout";
import { Beneficios } from "./components/sections/Beneficios";
import { Productos } from "./components/sections/Productos";
import { AboutUs } from "./components/sections/AboutUs";

function App() {
  return (
    <Layout title="BankWeb">
      <Hero />
      <Beneficios />
      <Productos />
      <AboutUs />
    </Layout>
  );
}

export default App;
