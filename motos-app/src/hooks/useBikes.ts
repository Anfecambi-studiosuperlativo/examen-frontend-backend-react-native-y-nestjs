import { useState, useEffect } from "react";

const API_URL = "http://10.44.177.38:3000/bikes";

interface Bike {
  id: number;
  foto: string;
  marca: string;
  modelo: string;
  color: string;
}

export function useBikes() {
  const [data, setData] = useState<Bike[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const loadBikes = async () => {
    try {
      setLoading(true);
      setError(false);
      const response = await fetch(API_URL);
      if (!response.ok) throw new Error("Error al obtener los datos");
      const result = await response.json();
      setData(result);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBikes();
  }, []);

  return { data, loading, error, retry: loadBikes };
}