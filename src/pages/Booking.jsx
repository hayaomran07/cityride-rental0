import { useState } from "react";
import { Link, useNavigate, useParams, useSearchParams } from "react-router";
import useDemoAccount, { demoEmail } from "../hooks/useDemoAccount";
import useCars from "../hooks/useCars";
import BookingForm from "../components/BookingForm";
import { priceTrip } from "../components/RentalSummary";

export default function Booking() {
  // js
  const { slug } = useParams();
  const [params] = useSearchParams();
  const { bookings } = useDemoAccount();
  const { cars, loading, error } = useCars();

  // Check if a specific car is selected
  function selectedCar() {
    return cars.find(car => car.slug === slug && car.isBookable === true);
  }

  // Select the car category and load its image
  const car = selectedCar();
  const id = params.get("edit");
  const old = bookings.find(booking => booking.id === id && booking.slug === slug);

  // Shown when no specific car is selected
  if (loading || error || !car)
    return (
      <main className="p-8">
        {error ||
          (loading
            ? "Loading reservation…"
            : "Choose a vehicle to begin.")}{" "}
        <Link to="/cars">Browse cars →</Link>
      </main>
    );
  if (
    id &&
    (!old || old.status === "Cancelled" || new Date(old.pickup) <= new Date())
  )
    return (
      <main className="p-8">
        This booking cannot be edited.{" "}
        <Link to="/my-bookings">My bookings</Link>
      </main>
    );
  return (
    <Reservation
      key={car.slug + ":" + id}
      car={car}
      old={old}
      params={params}
    />
  );
}

function Reservation({ car, old, params }) {
  const navigate = useNavigate();
  const { saveBooking } = useDemoAccount();
  const start = old?.pickup || params.get("pickup") || "";
  const end = old?.dropoff || params.get("return") || "";
  const [fields, setFields] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    license: "",
    birthDate: "",
    email: demoEmail,
    city: old?.city || "",
    pickup: old?.location || params.get("location") || "",
    returnLocation: old?.returnChoice || "Same",
    pickupDate: start.split("T")[0],
    pickupTime: start.split("T")[1] || "",
    returnDate: end.split("T")[0],
    returnTime: end.split("T")[1] || "",
    protection: old?.premium ? "premium" : "standard",
    extraDriver: old?.extraDriver || false,
    meetGreet: old?.meetGreet || false,
    requests: old?.requests || "",
    agreement: false,
  });

  // Show a message
  const [message, showMessage] = useState("");

  const pickup = fields.pickupDate + "T" + fields.pickupTime;
  const dropoff = fields.returnDate + "T" + fields.returnTime;
  const endLocation =
    fields.returnLocation === "Same" ? fields.pickup : fields.returnLocation;
  const premium = fields.protection === "premium";

  // Update reservation summary
  const quote = priceTrip(car.dailyPrice, pickup, dropoff, premium, fields.extraDriver);

  // Update the summary when inputs change
  function updateSummary(event) {
    const { name, type, checked, value } = event.target;
    setFields((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    showMessage("");
  }

  // Confirm booking
  function submit(event) {
    event.preventDefault();
    if (!quote || new Date(pickup) <= new Date())
      return showMessage("Choose a future pickup and a later return.");
    const birthday = new Date(fields.birthDate + "T00:00");
    const minAge = Number(car.minimumAge) || 25;
    birthday.setFullYear(birthday.getFullYear() + minAge);
    if (birthday > new Date(pickup))
      return showMessage(
        "The primary driver must be at least " +
          minAge +
          " on the pickup date.",
      );
    if (
      !fields.firstName.trim() ||
      !fields.lastName.trim() ||
      !fields.license.trim()
    )
      return showMessage("Complete the driver information.");
    const item = {
      id:
        old?.id ||
        crypto.randomUUID?.() ||
        Array.from(crypto.getRandomValues(new Uint8Array(16)), (byte) =>
          byte.toString(16).padStart(2, "0"),
        ).join(""),
      slug: car.slug,
      car: {
        name: car.name,
        imageUrl: car.imageUrl,
        dailyPrice: car.dailyPrice,
      },
      pickup,
      dropoff,
      location: fields.pickup,
      city: fields.city,
      returnChoice: fields.returnLocation,
      endLocation,
      premium,
      extraDriver: fields.extraDriver,
      meetGreet: fields.meetGreet,
      requests: fields.requests.trim(),
      quote,
      status: "In review",
    };
    try {
      saveBooking(item);
    } catch (err) {
      showMessage(err.message);
      return;
    }
    navigate("/booking-confirmation/" + item.id, { replace: true });
  }
  return (
    <BookingForm
      {...{
        car,
        quote,
        pickup,
        dropoff,
        endLocation,
        fields,
        message,
        updateSummary,
        submit,
      }}
    />
  );
}
