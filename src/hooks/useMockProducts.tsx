import { useState, useEffect } from "react";
import { TProduct } from "../store/productSlice";

export function useMockData(url = "mock.json") {
  const [data, setData] = useState<TProduct | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<String | null>(null);
  // useFetchMockData название
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await fetch(url);

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const json = await response.json();

        setData(json.products); // можно положить в стор а не в стейт
      } catch (err: unknown) {
        if (err instanceof Error) {
          // сделай тип сразу Base Error и с ним работай
          setError(err.message);
        } else {
          setError(String(err));
        }
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [url]);

  return { data, loading, error };
}
