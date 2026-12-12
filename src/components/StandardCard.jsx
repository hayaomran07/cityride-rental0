function StandardCard({ icon: Icon, title, description }) {
  return (
    <article className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
      <div className="inline-flex rounded bg-[#EFF4FF] p-2">
        <Icon className="w-5 h-5 mt-1 shrink-0 text-gold" aria-hidden="true" />
      </div>
      <h3 className="mt-3 font-heading font-bold">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-[#45474C]">{description}</p>
    </article>
  );
}
export default StandardCard;
