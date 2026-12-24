import styles from "./CareerCircuit.module.css";

// Two drawings of the same diagram: labelled on wide screens, slim on phones.
const WIDE = { step: 28, x0: 8, y0: 15, drop: 27, bundle: 7, pad: 5, node: 24, lead: 12, labels: true };
const SLIM = { step: 8, x0: 5, y0: 14, drop: 14, bundle: 4, pad: 3, node: 15, lead: 6, labels: false };

const lineX = (size, index) => size.x0 + index * size.step;

const animate = (delay) => ({ animationDelay: `${delay}s` });

/** A vertical line, drawn upwards from `from` to the top of the row. */
function Rise({ x, from, to = "-1", delay }) {
  return <line x1={x} x2={x} y1={from} y2={to} pathLength="1" className={styles.line} style={animate(delay)} />;
}

/** One past job: its disciplines start here, and older ones pass through. */
function Stretch({ size, before, starts, delay, className }) {
  return (
    <svg aria-hidden="true" className={`${styles.svg} ${className}`}>
      {Array.from({ length: before }, (_, i) => (
        <Rise key={i} x={lineX(size, i)} from="100%" delay={delay} />
      ))}
      {starts.map((name, i) => {
        const x = lineX(size, before + i);
        // The rightmost line starts highest, which leaves room for the labels.
        const y = size.y0 + (starts.length - 1 - i) * size.drop;
        return (
          <g key={name}>
            <Rise x={x} from={y - size.pad} delay={delay} />
            <circle cx={x} cy={y} r={size.pad} className={styles.pad} style={animate(delay)} />
            {size.labels && (
              <text x={x + 13} y={y + 5} className={styles.name} style={animate(delay)}>
                {name}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}

const nodeY = (size) => size.node + 2;

/** The current job, where every line bends at 45 degrees and bundles together. */
function Join({ size, count, delay, className }) {
  const mid = (count - 1) / 2;
  const centre = lineX(size, mid);
  const bendY = nodeY(size) + size.node + size.lead + mid * (size.step - size.bundle);
  const nodeStyle = animate(delay + 0.3);
  return (
    <svg aria-hidden="true" className={`${styles.svg} ${className}`}>
      {Array.from({ length: count }, (_, i) => {
        const from = lineX(size, i);
        const offset = (i - mid) * size.bundle;
        const to = centre + offset;
        const end = nodeY(size) + Math.sqrt(size.node ** 2 - offset ** 2);
        return (
          <g key={i}>
            <Rise x={from} from="100%" to={bendY} delay={delay} />
            <path
              d={`M${from} ${bendY + 1}V${bendY}L${to} ${bendY - Math.abs(from - to)}V${end}`}
              pathLength="1"
              className={styles.line}
              style={animate(delay + 0.15)}
            />
          </g>
        );
      })}
      <circle cx={centre} cy={nodeY(size)} r={size.node} className={styles.pad} style={nodeStyle} />
      <circle cx={centre} cy={nodeY(size)} r={size.node / 2} className={styles.core} style={nodeStyle} />
    </svg>
  );
}

/**
 * The jobs as an ordinary list, newest first, beside a drawing of each
 * discipline starting where it was first practised and feeding the current job.
 */
export default function CareerCircuit({ jobs }) {
  const startsIn = (list) => list.reduce((total, job) => total + (job.starts?.length ?? 0), 0);

  return (
    <ol className={styles.list}>
      {jobs.map((job, i) => {
        const current = i === 0;
        const delay = (jobs.length - 1 - i) * 0.15;
        const Drawing = current ? Join : Stretch;
        const shared = current
          ? { count: startsIn(jobs), delay }
          : { before: startsIn(jobs.slice(i + 1)), starts: job.starts ?? [], delay };
        return (
          <li
            key={job.dates}
            className={`${styles.row} ${current ? styles.current : ""}`}
            style={current ? { "--node-wide": `${nodeY(WIDE)}px`, "--node-slim": `${nodeY(SLIM)}px` } : undefined}
          >
            <div className={styles.drawing}>
              <Drawing size={WIDE} className={styles.wide} {...shared} />
              <Drawing size={SLIM} className={styles.slim} {...shared} />
            </div>
            <div className={styles.text}>
              <h3 className={current ? "text-2xl font-bold leading-tight" : "text-lg font-bold leading-snug"}>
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
