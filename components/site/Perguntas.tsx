export default function Perguntas({ itens }: { itens: { pergunta: string; resposta: string }[] }) {
  return (
    <div className="cx-larg cx-duas cx-faq">
      <h2>Perguntas frequentes</h2>
      <div>
        {itens.map((f, i) => (
          <details key={f.pergunta} open={i === 0}>
            <summary>{f.pergunta}</summary>
            <p>{f.resposta}</p>
          </details>
        ))}
      </div>
    </div>
  );
}
