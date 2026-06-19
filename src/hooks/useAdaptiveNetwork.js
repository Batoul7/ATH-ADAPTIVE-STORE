import { useEffect, useState } from "react";

export default function useAdaptiveNetwork() {
  const getNetworkInfo = () => {
    const connection =
      navigator.connection ||
      navigator.mozConnection ||
      navigator.webkitConnection;

    if (!connection) {
      return {
        level: "medium",
        effectiveType: "unknown",
        saveData: false,
        downlink: null,
        rtt: null,
        supported: false,
      };
    }

    const effectiveType = connection.effectiveType || "unknown";
    const saveData = connection.saveData || false;
    const downlink = connection.downlink || null;
    const rtt = connection.rtt || null;

    let level = "high";

    if (
      saveData ||
      effectiveType === "slow-2g" ||
      effectiveType === "2g" ||
      rtt > 800 ||
      downlink < 0.8
    ) {
      level = "low";
    } else if (
      effectiveType === "3g" ||
      rtt > 300 ||
      downlink < 2
    ) {
      level = "medium";
    }

    return {
      level,
      effectiveType,
      saveData,
      downlink,
      rtt,
      supported: true,
    };
  };

  const [network, setNetwork] = useState(getNetworkInfo);

  useEffect(() => {
    const connection =
      navigator.connection ||
      navigator.mozConnection ||
      navigator.webkitConnection;

    if (!connection) return;

    const updateNetwork = () => {
      setNetwork(getNetworkInfo());
    };

    connection.addEventListener("change", updateNetwork);

    return () => {
      connection.removeEventListener("change", updateNetwork);
    };
  }, []);

  return {
    ...network,
    isLow: network.level === "low",
    isMedium: network.level === "medium",
    isHigh: network.level === "high",
  };
}