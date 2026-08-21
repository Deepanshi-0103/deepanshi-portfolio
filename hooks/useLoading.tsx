"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

type LoadingContextValue = {
  isLoading: boolean;
  hasLoaded: boolean;
  finishLoading: () => void;
};

const LoadingContext = createContext<LoadingContextValue>({
  isLoading: true,
  hasLoaded: false,
  finishLoading: () => {},
});

export function LoadingProvider({ children }: { children: ReactNode }) {
  const [isLoading, setIsLoading] = useState(true);
  const [hasLoaded, setHasLoaded] = useState(false);
  const done = useRef(false);

  const finishLoading = useCallback(() => {
    if (done.current) return;
    done.current = true;
    setIsLoading(false);
    window.setTimeout(() => setHasLoaded(true), 400);
  }, []);

  // Absolute fallback so splash never hangs forever
  useEffect(() => {
    const failsafe = window.setTimeout(() => {
      finishLoading();
    }, 4500);
    return () => window.clearTimeout(failsafe);
  }, [finishLoading]);

  const value = useMemo(
    () => ({ isLoading, hasLoaded, finishLoading }),
    [isLoading, hasLoaded, finishLoading],
  );

  return (
    <LoadingContext.Provider value={value}>{children}</LoadingContext.Provider>
  );
}

export function useLoading() {
  return useContext(LoadingContext);
}
