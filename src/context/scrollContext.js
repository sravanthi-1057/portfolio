import { createContext, useContext } from "react";

export const ScrollContext = createContext({
  scrollTo: () => {},
});

export function useScroll() {
  return useContext(ScrollContext);
}
