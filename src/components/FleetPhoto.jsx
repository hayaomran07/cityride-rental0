import useCars from "../hooks/useCars";

export default function FleetPhoto({ slug, className = "" }) {
  const { cars } = useCars();
  const available = cars.filter(
    (car) => car.imageUrl && /^https?:\/\//i.test(car.imageUrl),
  );
  const car =
    available.find((item) => item.slug === slug) ||
    available.find((item) => item.isBookable) ||
    available[0];
  return car ? (
    <img className={className} src={car.imageUrl} alt={car.name} />
  ) : (
    <div className={className + " bg-primary"} aria-hidden="true" />
  );
}
