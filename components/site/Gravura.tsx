import { gravuras, pinta, roseta } from "./gravuras";

/** Gravura do app. `onde` diferencia o recorte quando o mesmo app aparece mais de uma vez na página. */
export default function Gravura({ app, onde }: { app: string; onde: string }) {
  return (
    <svg
      className="gravura"
      viewBox="-100 -100 200 200"
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: pinta(gravuras[app](`g-${onde}-${app}`)) }}
    />
  );
}

export function Roseta() {
  return <svg className="gravura ag-roseta" viewBox="-200 -200 400 400" aria-hidden="true" dangerouslySetInnerHTML={{ __html: roseta() }} />;
}
