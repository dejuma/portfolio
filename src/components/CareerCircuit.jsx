import styles from "./CareerCircuit.module.css";

// Two drawings of the same diagram: labelled on wide screens, slim on phones.
const WIDE = { step: 28, x0: 8, y0: 15, drop: 27, bundle: 7, pad: 5, node: 24, lead: 12, labels: true };
const SLIM = { step: 8, x0: 5, y0: 14, drop: 14, bundle: 4, pad: 3, node: 15, lead: 6, labels: false };

const lineX = (size, index) => size.x0 + index * size.step;

function Line({ delay, ...props }) {
  return <path pathLength="1" className={styles.line} style={{ animationDelay: `${delay}s` }} {...props} />;
}

/** One job's stretch of the diagram: earlier lines pass through, new ones start. */
function Stretch({ size, before, starts, delay, className }) {
  const throughLines = Array.from({ length: before }, (_, i) => lineX(size, i));
  return (
    <svg aria-hidden="true" className={`${styles.svg} ${className}`}>
      {throughLines.map((x) => (
        <line key={x} x1={x} x2={x} y1="-1" y2="100%" pathLength="1" className={styles.line} style={{ animationDelay: `${delay}s` }} />
      ))}
      {starts.map((name, i) => {
        const x = lineX(size, before + i);
        const y = size.y0 + i * size.drop;
        const style = { animationDelay: `${delay + i * 0.06}s` };
        return (
          <g key={name}>
            <line x1={x} x2={x} y1={y + size.pad} y2="100%" pathLength="1" className={styles.line} style={style} />
            <circle cx={x} cy={y} r={size.pad} className={styles.pad} style={style} />
            {size.labels && (
              <text x={x + 13} y={y + 5} className={styles.name} style={style}>
                {name}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}

/** Where every line bends at 45 degrees, bundles up and joins the current job. */
function Join({ size, count, delay, className }) {
  const mid = (count - 1) / 2;
  const centre = lineX(size, mid);
  const nodeY = joinY(size, count);
  return (
    <svg aria-hidden="true" className={`${styles.svg} ${className}`}>
      {Array.from({ length: count }, (_, i) => {
        const from = lineX(size, i);
        const offset = (i - mid) * size.bundle;
        const to = centre + offset;
        const bendEnd = size.lead + Math.abs(from - to);
        const end = nodeY - Math.sqrt(size.node ** 2 - offset ** 2);
        return <Line key={i} delay={delay} d={`M${from} -1V${size.lead}L${to} ${bendEnd}V${end}`} />;
      })}
      <circle cx={centre} cy={nodeY} r={size.node} className={styles.pad} style={{ animationDelay: `${delay + 0.45}s` }} />
      <circle cx={centre} cy={nodeY} r={size.node / 2} className={styles.core} style={{ animationDelay: `${delay + 0.45}s` }} />
    </svg>
  );
}

/** Centre of the final node; the job title is lined up with it. */
function joinY(size, count) {
  const bend = ((count - 1) / 2) * (size.step - size.bundle);
  return size.lead + bend + size.lead + size.node;
}

/**
 * The jobs as an ordinary list, oldest first, beside a drawing of each
 * discipline starting where it was first practised and joining at the last job.
 */
export default function CareerCircuit({ jobs }) {
  const rows = [];
  let count = 0;
  for (const job of jobs) {
    const starts = job.starts ?? [];
    rows.push({ job, starts, before: count });
    count += starts.length;
  }

  return (
    <ol className={styles.list}>
      {rows.map(({ job, starts, before }, i) => {
        const last = i === rows.length - 1;
        const delay = 0.2 + i * 0.45;
        const Drawing = last ? Join : Stretch;
        const shared = last ? { count, delay } : { before, starts, delay };
        return (
          <li
            key={job.dates}
            className={`${styles.row} ${last ? styles.last : ""}`}
            style={last ? { "--join-wide": `${joinY(WIDE, count)}px`, "--join-slim": `${joinY(SLIM, count)}px` } : undefined}
          >
            <div className={styles.drawing}>
              <Drawing size={WIDE} className={styles.wide} {...shared} />
              <Drawing size={SLIM} className={styles.slim} {...shared} />
            </div>
            <div className={styles.text}>
              <h3 className={last ? "text-2xl font-bold leading-tight" : "text-lg font-bold leading-snug"}>
                {job.role}, {job.org}
              </h3>
              <p className="label mt-1">{job.dates}</p>
              <p className="mt-2">{job.text}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
