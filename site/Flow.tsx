import type { Case, FlowNode } from '@root/site/work';

const KIND = { system: 'System', person: 'Person', check: 'Check', output: 'Output' };

export function Lane({ name, nodes, apart }: { name: string; nodes: FlowNode[]; apart?: boolean }) {
  return (
    <div className="lane">
      <p className="label">{name}</p>
      <div className={apart ? 'flow apart' : 'flow'}>
        {nodes.map((n, i) => (
          <div key={i} className={`node ${n.kind}`}>
            <span className="kind">{KIND[n.kind]}</span>
            {n.label}
            {n.note ? <span className="note">{n.note}</span> : null}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Flow({ item }: { item: Case }) {
  return (
    <figure className="fig">
      <figcaption>
        Process, before and after
      </figcaption>
      <Lane name="Before" nodes={item.before} />
      <Lane name="After" nodes={item.after} />
    </figure>
  );
}
