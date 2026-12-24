const formatter = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

export default function EntryMeta({ entry }) {
  return (
    <p className="label mt-1">
      {entry.draft && <strong className="text-ink">Draft, </strong>}
      <time dateTime={entry.date}>{formatter.format(new Date(entry.date))}</time>
      {entry.tags.length > 0 && ` in ${entry.tags.join(", ")}`}
    </p>
  );
}
