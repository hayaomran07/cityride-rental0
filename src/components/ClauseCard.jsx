function ClauseCard({ id, number, title, label, children }) {
  return (
    <li
      id={id}
      data-clause=""
      className="scroll-mt-24 rounded-lg border border-gray-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
    >
      <div className="flex flex-wrap items-start gap-3">
        <h3 className="flex items-center gap-3 font-heading text-3xl font-bold">
          <span
            aria-hidden="true"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-primary text-sm font-bold text-gold"
          >
            {number}
          </span>
          {title}
        </h3>

        {label}
      </div>

      {children}
    </li>
  );
}
export default ClauseCard;
