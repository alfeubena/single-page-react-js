import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import Card from "./components/card";
import Filter from "./components/filter";
import Footer from "./components/footer";
import Header from "./components/header";
import Info from "./components/info";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <div className="flex flex-col h-screen bg-[#F4FBFF]">
      <Header />
      <main className="flex-1 max-w-300 m-auto w-full">
        <Filter
          title="Busque o conteúdo que deseja assistir hoje"
          placeholder="Busque seu curso"
        />
        <div className="bg-white rounded-md py-2 mt-8">
          <p className="text-[#00A2F7] font-bold text-center">
            Os cursos mais buscados
          </p>
          <div className="grid grid-cols-4 mt-3 gap-2">
            <Card title="Fundamentos do React.js" img="./react.png" />
            <Card title="Fundamentos do Node.js" img="./node.png" />
            <Card title="Fundamentos do Next.js" img="./Next.png" />
            <Card title="Fundamentos do TailwindCSS" img="./TailwindCSS.png" />
          </div>
        </div>
        <Info />
      </main>
      <Footer />
    </div>
  </StrictMode>,
);
