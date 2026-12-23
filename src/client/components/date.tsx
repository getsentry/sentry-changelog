const formatDate = (date: string | Date, month: "long" | "short") =>
  new Date(date).toLocaleDateString("en-US", {
    day: "numeric",
    month,
    timeZone: "UTC",
    year: "numeric",
  });

export function DateComponent({
  className,
  date,
  month = "long",
}: {
  className?: string;
  date: string | Date;
  month?: "long" | "short";
}) {
  return (
    <time
      className={className}
      dateTime={new Date(date).toISOString().slice(0, 10)}
    >
      {formatDate(date, month)}
    </time>
  );
}
