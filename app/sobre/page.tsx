import { Heart, Lightbulb, Target } from "lucide-react";
import CabecalhoPagina from "@/components/CabecalhoPagina";

export const metadata = {
  title: "Sobre a Agrega",
  description: "Quem faz o Agrega ERP e por que criamos software de gestão integrado para a construção civil.",
  alternates: { canonical: "/sobre" },
};

const valores = [
  {
    icone: Target,
    titulo: "Missão",
    texto: "Transformar a gestão de obras, vendas, frotas e projetos na construção civil com tecnologia acessível e integrada.",
  },
  {
    icone: Lightbulb,
    titulo: "Visão",
    texto:
      "Ser a plataforma de referência para quem constrói e projeta e busca eficiência, controle financeiro e decisões baseadas em dados.",
  },
  { icone: Heart, titulo: "Valores", texto: "Simplicidade, transparência e compromisso com o resultado do cliente." },
];

export default function SobrePage() {
  return (
    <>
      <CabecalhoPagina
        rotulo="Sobre"
        titulo="Feito por quem conhece a obra."
        texto="A Agrega nasceu da experiência de profissionais da engenharia e da arquitetura que conhecem, na prática, as limitações dos softwares genéricos."
      />

      <div className="mx-auto max-w-6xl px-6 pb-24">
        <div className="grid gap-5 md:grid-cols-3">
          {valores.map((v) => (
            <div key={v.titulo} className="rounded-3xl border border-agrega-line bg-agrega-surface p-8">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-agrega-blue text-white">
                <v.icone size={24} />
              </span>
              <h2 className="mt-6 font-display text-[22px] font-bold">{v.titulo}</h2>
              <p className="mt-2.5 leading-relaxed text-agrega-muted">{v.texto}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 rounded-3xl border border-agrega-line p-8 md:p-12">
          <h2 className="font-display text-3xl font-extrabold tracking-tight">Equipe</h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-agrega-muted">
            Fundada por profissionais da construção civil. Conforme a empresa cresce, novos membros serão apresentados aqui.
          </p>
        </div>
      </div>
    </>
  );
}
