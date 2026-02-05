import { createContext, useState } from "react";
import moviesData from "../Json/Movie";

export const MovieContext = createContext();

export const MovieProvider = ({ children }) => {
  const [movies] = useState(moviesData);

  return (
    <MovieContext.Provider value={{ movies }}>
      {children}
    </MovieContext.Provider>
  );
};
