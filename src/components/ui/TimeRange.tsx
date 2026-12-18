/** "09:00–18:00": en dash, no spaces, tabular, never breaks. Screen readers
 *  get the spoken form instead of the digits. */
export function TimeRange({
  opens,
  closes,
  spoken,
}: {
  opens: string;
  closes: string;
  spoken: string;
}) {
  return (
    <span className="time-range">
      <span aria-hidden="true">
        <time dateTime={opens}>{opens}</time>
        {"–"}
        <time dateTime={closes}>{closes}</time>
      </span>
      <span className="sr-only">{spoken}</span>
    </span>
  );
}
