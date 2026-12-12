import { Link } from "react-router";
export const topics = [
  "All Reviews",
  "Vehicle Quality",
  "Booking Experience",
  "Customer Service",
];
export function ReviewSummary({ reviews, onWrite }) {
  const average =
    reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
  return (
    <section className="my-6 grid items-center gap-6 rounded-lg border border-gray-200 bg-white p-6 md:grid-cols-3">
      <div>
        <h2 className="font-heading font-bold">Overall Fleet Satisfaction</h2>
        <p className="my-2 text-4xl font-bold">
          {average.toFixed(2)}{" "}
          <small className="text-lg text-slate">/ 5.0</small>
        </p>
        <p className="text-sm">Based on {reviews.length} reviews</p>
        <button
          onClick={onWrite}
          className="mt-3 rounded bg-primary px-4 py-2 text-white transition-colors duration-150 hover:bg-primary/90"
        >
          Write a Review
        </button>
      </div>
      <dl className="space-y-2">
        {[5, 4, 3, 2, 1].map((stars) => {
          const count = reviews.filter((r) => r.rating === stars).length;
          return (
            <div key={stars} className="flex items-center gap-2 text-xs">
              <dt>{stars} ★</dt>
              <dd className="flex flex-1 items-center gap-2">
                <progress
                  aria-label={stars + " star reviews"}
                  className="h-2 w-full accent-[#755A26]"
                  max={reviews.length}
                  value={count}
                />
                {count}
              </dd>
            </div>
          );
        })}
      </dl>
      <div className="rounded-lg bg-[#EFF4FF] p-5">
        <h3 className="font-bold">CityRide rental standards</h3>
        <p className="my-2 text-sm">
          Chassis match guarantee · Concierge support
        </p>
        <Link to="/cars" className="text-sm font-semibold underline">
          Explore Fleet →
        </Link>
      </div>
    </section>
  );
}
export function ReviewForm({ onSave, onCancel }) {
  function submit(e) {
    e.preventDefault();
    const f = e.currentTarget,
      d = new FormData(f);
    const name = d.get("name").trim(),
      quote = d.get("quote").trim();
    if (!name || !quote) {
      const field = f.elements[name ? "quote" : "name"];
      field.setCustomValidity("Please enter some text.");
      field.reportValidity();
      return;
    }
    onSave({
      id: Array.from(crypto.getRandomValues(new Uint32Array(3))).join("-"),
      name,
      quote,
      rating: Number(d.get("rating")),
      category: d.get("category"),
      date: new Date().toLocaleDateString(),
      vehicle: "CityRide experience",
    });
  }
  return (
    <form
      id="write"
      onSubmit={submit}
      onInput={(e) => e.target.setCustomValidity("")}
      className="my-5 grid gap-3 rounded-xl border bg-white p-5"
    >
      <h2 className="font-heading text-xl font-bold">Write a Review</h2>
      <label>
        Display name
        <input
          autoFocus
          required
          maxLength={60}
          name="name"
          className="block w-full rounded border p-2"
        />
      </label>
      <label>
        Topic
        <select name="category" className="block w-full rounded border p-2">
          {topics.slice(1).map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </label>
      <label>
        Rating
        <select name="rating" className="block rounded border p-2">
          {[5, 4, 3, 2, 1].map((n) => (
            <option key={n} value={n}>
              {n} stars
            </option>
          ))}
        </select>
      </label>
      <label>
        Your review
        <textarea
          required
          maxLength={1800}
          name="quote"
          className="block w-full rounded border p-2"
        />
      </label>
      <p className="text-sm">Your demo review is saved in this browser.</p>
      <div className="flex gap-4">
        <button className="rounded bg-gold px-4 py-2 transition-colors duration-150 hover:bg-gold/90">
          Save review
        </button>
        <button
          type="button"
          className="rounded bg-primary text-canvas px-2 py-1 transition-colors duration-150 hover:bg-primary/90"
          onClick={onCancel}
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
