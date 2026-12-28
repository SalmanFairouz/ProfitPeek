export default function Card({ as: Tag = 'div', className = '', padded = true, interactive = false, children, ...rest }) {
  return (
    <Tag
      className={[
        'rounded-2xl border border-line bg-surface',
        padded ? 'p-5' : '',
        interactive
          ? 'cursor-pointer transition-all duration-150 hover:-translate-y-0.5 hover:border-line-strong hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus'
          : '',
        className,
      ].join(' ')}
      {...rest}
    >
      {children}
    </Tag>
  );
}

export function CardStat({ label, value, note }) {
  return (
    <Card className="flex flex-col gap-1.5">
      <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-ink-subtle">{label}</span>
      <span className="font-mono text-2xl tracking-tight text-ink">{value}</span>
      {note ? <span className="text-[13px] text-positive">{note}</span> : null}
    </Card>
  );
}
