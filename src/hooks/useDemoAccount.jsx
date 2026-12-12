import { auth } from "../firebase";
import {
  browserLocalPersistence,
  browserSessionPersistence,
  onAuthStateChanged,
  setPersistence,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import { createContext, useContext, useEffect, useState } from "react";
import { Navigate, useLocation } from "react-router";

export const demoEmail = "demo@cityride.example";
export const demoPassword = "CityRide2026!";
const Account = createContext(null);
const prefix = "cityride.demo.v1.";
function read(key, fallback) {
  const value = localStorage.getItem(prefix + key);
  return value === null ? fallback : JSON.parse(value);
}
export function passwordRules(value) {
  return [
    value.length >= 8,
    /[A-Z]/.test(value),
    /[0-9]/.test(value),
    /[^A-Za-z0-9\s]/.test(value),
  ];
}
export function DemoAccountProvider({ children }) {
  const [user, setUser] = useState(undefined);
  const signedIn = user?.email?.toLowerCase() === demoEmail;

  useEffect(() => {
    return onAuthStateChanged(auth, setUser);
  }, []);

  const [favorites, setFavorites] = useState(() => read("favorites", []));
  const [bookings, setBookings] = useState(() => read("bookings", []));
  useEffect(() => {
    function sync() {
      setFavorites(read("favorites", []));
      setBookings(read("bookings", []));
    }
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);
  async function login(email, password, remember) {
    if (email.trim().toLowerCase() !== demoEmail) return false;

    const persistence = remember
      ? browserLocalPersistence
      : browserSessionPersistence;
    await setPersistence(auth, persistence);
    const result = await signInWithEmailAndPassword(auth, demoEmail, password);
    setUser(result.user);
    return true;
  }

  async function logout() {
    await signOut(auth);
  }

  function toggleFavorite(slug) {
    if (!signedIn) return;
    const saved = read("favorites", []);
    const next = saved.includes(slug)
      ? saved.filter((s) => s !== slug)
      : [...saved, slug];
    localStorage.setItem(prefix + "favorites", JSON.stringify(next));
    setFavorites(next);
  }
  function saveBooking(item) {
    const saved = read("bookings", []);
    const overlap = saved.some(
      (b) =>
        b.id !== item.id &&
        b.slug === item.slug &&
        b.status !== "Cancelled" &&
        item.pickup < b.dropoff &&
        b.pickup < item.dropoff,
    );
    if (overlap)
      throw new Error(
        "That car already has a reservation for part of this trip.",
      );
    const next = [item, ...saved.filter((b) => b.id !== item.id)];
    localStorage.setItem(prefix + "bookings", JSON.stringify(next));
    setBookings(next);
  }
  function cancelBooking(id) {
    const next = read("bookings", []).map((b) =>
      b.id === id ? { ...b, status: "Cancelled" } : b,
    );
    localStorage.setItem(prefix + "bookings", JSON.stringify(next));
    setBookings(next);
  }

  if (user === undefined) {
    return (
      <p role="status" className="p-6">
        Checking your account…
      </p>
    );
  }

  return (
    <Account.Provider
      value={{
        signedIn,
        login,
        logout,
        favorites,
        toggleFavorite,
        bookings,
        saveBooking,
        cancelBooking,
      }}
    >
      {children}
    </Account.Provider>
  );
}
export default function useDemoAccount() {
  return useContext(Account);
}
export function RequireAccount({ children }) {
  const { signedIn } = useDemoAccount();
  const location = useLocation();
  return signedIn ? (
    children
  ) : (
    <Navigate
      to="/login"
      replace
      state={{ from: location.pathname + location.search + location.hash }}
    />
  );
}
