import { createContext, useContext } from "react";
import useAdaptiveNetwork from "../hooks/useAdaptiveNetwork";

const NetworkContext = createContext(null);

export function NetworkProvider({ children }) {
  const network = useAdaptiveNetwork();

  return (
    <NetworkContext.Provider value={network}>
      {children}
    </NetworkContext.Provider>
  );
}

export function useNetwork() {
  const context = useContext(NetworkContext);

  if (!context) {
    throw new Error("useNetwork must be used inside NetworkProvider");
  }

  return context;
}