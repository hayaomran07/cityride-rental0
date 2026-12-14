import {
  useEffect,
  useRef,
  useState,
  useContext,
  createContext,
  createElement,
} from "react";

const CARS_URL = "https://6b1aa8dd9db001fe3a89c39d.mockapi.io/cars";

const Catalog = createContext(null);
export default function useCars() {
  return useContext(Catalog);
}
export function FleetProvider({ children }) {
  const lastCarList = useRef(null);
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadCars() {
      try {
        const response = await fetch(CARS_URL, { signal: controller.signal });

        if (!response.ok) {
          throw new Error("Could not load the cars.");
        }

        const data = await response.json();
        setCars(data);
      } catch {
        if (!controller.signal.aborted) {
          setError("Could not load the cars. Please try again later.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadCars();
    return () => controller.abort();
  }, []);

  return createElement(
    Catalog.Provider,
    { value: { cars, loading, error, lastCarList } },
    children,
  );
}
