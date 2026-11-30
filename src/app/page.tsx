import { ScrollProgress } from "@/components/ui/scroll-progress";
import { Navbar } from "@/components/sections/navbar";
import { Hero } from "@/components/sections/hero";
import { Areas } from "@/components/sections/areas";
import { Servicos } from "@/components/sections/servicos";
import { ComoComecar } from "@/components/sections/como-comecar";
import { Equipe } from "@/components/sections/equipe";
import { Depoimentos } from "@/components/sections/depoimentos";
import { Conteudos } from "@/components/sections/conteudos";
import { Radio } from "@/components/sections/radio";
import { Contato } from "@/components/sections/contato";
import { Rodape } from "@/components/sections/rodape";

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main id="topo">
        <Hero />
        <Areas />
        <Servicos />
        <ComoComecar />
        <Equipe />
        <Depoimentos />
        <Conteudos />
        <Radio />
        <Contato />
      </main>
      <Rodape />
    </>
  );
}
