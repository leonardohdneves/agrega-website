import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { conecta } from "@/lib/produtos";

/** Faixa do Agrega Conecta depois da lista de produtos (início e /produtos). */
export default function FaixaConecta({ className = "" }: { className?: string }) {
  return (
    <Link
      href={conecta.href}
      className={`group flex flex-col gap-8 overflow-hidden rounded-3xl border border-[#C9A24B]/50 bg-[#081B31] p-8 md:flex-row md:items-center md:justify-between md:p-12 ${className}`}
    >
      <span className="block max-w-xl">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/conecta/logo-escuro.svg" alt="Agrega Conecta" className="h-[26px] w-auto" />
        <span className="mt-7 block font-display text-2xl font-semibold leading-snug text-white [text-wrap:balance] md:text-[28px]">{conecta.titulo}</span>
        <span className="mt-3 block text-[16px] leading-relaxed text-[#C5D0DC]">{conecta.texto}</span>
        <span className="mt-6 inline-flex items-center gap-2 font-semibold text-[#E3C98D] group-hover:text-white">
          Conhecer o Conecta <ArrowRight size={18} />
        </span>
      </span>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/conecta/gravura.svg" alt="" aria-hidden="true" className="w-full max-w-[300px] shrink-0" />
    </Link>
  );
}
