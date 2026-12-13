import { Link } from "react-router";
import { Star } from "lucide-react";
function ReviewCard({ quote, name, role }) {
  return (
    <Link
      to="/reviews"
      aria-label={`Read reviews, including the one from ${name}`}
      className="block rounded-lg border border-primary/10 bg-white p-5 shadow-sm transition-shadow hover:shadow-md focus-visible:outline-2 focus-visible:outline-gold"
    >
      <div
        className="mb-2 flex gap-1 text-gold"
        role="img"
        aria-label="5 out of 5 stars"
      >
        {[1, 2, 3, 4, 5].map((number) => (
          <Star key={number} className="h-4 w-4" aria-hidden="true" />
        ))}
      </div>
      <blockquote className="text-sm italic leading-6">“{quote}”</blockquote>
      <p className="mt-3 font-heading font-bold">{name}</p>
      <p className="text-sm text-slate">{role}</p>
    </Link>
  );
}
export default ReviewCard;
