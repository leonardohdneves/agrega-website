import { redirect } from "next/navigation";
import { Lock } from "lucide-react";
import Logo from "@/components/Logo";
import { senhaDefinida, temAcesso, voltaSegura } from "@/lib/apresentacoesAcesso";

export const dynamic = "force-dynamic";

const avisos: Record<string, string> = {
  senha: "Senha incorreta. Tente de novo.",
  espera: "Muitas tentativas. Espere 15 minutos e tente de novo.",
  fechada: "A área de apresentações ainda está fechada.",
};

export default function EntrarApresentacoes({ searchParams }: { searchParams: { erro?: string; volta?: string; saiu?: string } }) {
  const volta = voltaSegura(searchParams.volta);
  if (temAcesso()) redirect(volta);
  const aberta = senhaDefinida();
  const aviso = searchParams.erro ? avisos[searchParams.erro] : undefined;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-auto bg-[#0E1B2E] px-6 py-10">
      <div className="w-full max-w-[400px] rounded-3xl bg-white p-8 shadow-2xl sm:p-10">
        <Logo tamanho={34} />
        <h1 className="mt-8 flex items-center gap-2 font-display text-2xl font-bold text-agrega-ink">
          <Lock size={20} className="text-agrega-blue" /> Apresentações
        </h1>
        {aberta ? (
          <form action="/apresentacoes/acesso" method="post" className="mt-6">
            <input type="hidden" name="volta" value={volta} />
            {/* Campo de usuário oculto: ajuda o gerenciador de senhas do celular a salvar a senha desta área. */}
            <input type="text" name="usuario" autoComplete="username" value="Apresentações do Agrega" readOnly hidden />
            <label htmlFor="senha" className="text-sm font-semibold text-agrega-ink">
              Senha
            </label>
            <input
              id="senha"
              name="senha"
              type="password"
              required
              autoFocus
              autoComplete="current-password"
              className="mt-2 h-12 w-full rounded-xl border border-agrega-line-strong px-4 text-base outline-none focus:border-agrega-blue focus:ring-2 focus:ring-agrega-blue/20"
            />
            {aviso && <p className="mt-3 text-sm font-medium text-red-600">{aviso}</p>}
            {searchParams.saiu && !aviso && <p className="mt-3 text-sm text-agrega-muted">Você saiu da área de apresentações.</p>}
            <button type="submit" className="btn-primario mt-6 h-12 w-full">
              Entrar
            </button>
          </form>
        ) : (
          <p className="mt-4 leading-relaxed text-agrega-muted">
            A área de apresentações ainda está fechada. Ela abre quando a senha for definida no servidor do site.
          </p>
        )}
      </div>
    </div>
  );
}
