import { useEffect, useState, useMemo } from "react";
import { API_URL } from "../constants/api";

const cache: Record<string, any> = {};

export default function usePokemons() {
  const [url, setUrl] = useState(API_URL);
  const [data, setData] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [nextUrl, setNextUrl] = useState<string | null>(null);
  const [prevUrl, setPrevUrl] = useState<string | null>(null);

  async function loadData(isRefresh = false) {
    try {
      if (isRefresh) setRefreshing(true);
      else setLoading(true);

      if (cache[url] && !isRefresh) {
        const cached = cache[url];
        setData(cached.results || []);
        setNextUrl(cached.next);
        setPrevUrl(cached.previous);
        setError(null);
        setLoading(false);
        return;
      }

      const res = await fetch(url);
      if (!res.ok) throw new Error("Network error");
      const json = await res.json();

      cache[url] = json;

      setData(json.results || []);
      setNextUrl(json.next);
      setPrevUrl(json.previous);
      setError(null);
    } catch (err) {
      setError("Error de red");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }

  useEffect(() => {
    loadData();
  }, [url]);

  const onRefresh = () => loadData(true);

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return data.filter((p) => p.name.toLowerCase().includes(q));
  }, [data, search]);

  return {
    loading,
    refreshing,
    error,
    filtered,
    search,
    setSearch,
    onRefresh,
    goToNext: () => nextUrl && setUrl(nextUrl),
    goToPrev: () => prevUrl && setUrl(prevUrl),
    hasNext: !!nextUrl,
    hasPrev: !!prevUrl,
  };
}
