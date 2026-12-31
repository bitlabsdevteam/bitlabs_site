import { editorial, type Locale } from "@/lib/editorial-content";
function DiagramArrow() {
  return <div className="diagram-arrow" aria-hidden="true" />;
}
export function SystemDiagram({ locale }: { locale: Locale }) {
  const d = editorial[locale].diagram;
  return (
    <figure className="system-diagram" aria-label={d.title}>
      <div className="diagram-flow">
        <div className="diagram-node">{d.input}</div>
        <DiagramArrow />
        <div className="diagram-boundary">
          <div className="diagram-node">{d.context}</div>
          <DiagramArrow />
          <div className="diagram-node diagram-model">{d.model}</div>
          <DiagramArrow />
          <div className="diagram-pair">
            <div className="diagram-node">{d.tools}</div>
            <div className="diagram-node diagram-approval">{d.review}</div>
          </div>
        </div>
        <DiagramArrow />
        <div className="diagram-node">{d.output}</div>
      </div>
      <figcaption>
        <span>{d.caption}</span>
        <span>{d.rail}</span>
      </figcaption>
    </figure>
  );
}
