import { useEffect, useState } from "react";

export default function useDebounce(value: string, delay: number) {
  const [delayedValue, setDelayedVlaue] = useState<string>();

  useEffect(() => {
    const timer = setTimeout(() => {
      setDelayedVlaue(value);
      return () => clearTimeout(timer);
    }, delay);
  }, [value]);

  return delayedValue;
}
