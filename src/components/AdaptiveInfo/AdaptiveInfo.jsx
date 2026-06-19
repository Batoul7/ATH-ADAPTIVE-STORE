import { useNetwork } from "../../context/NetworkContext";
import adaptiveConfig from "../../config/adaptiveConfig";

export default function AdaptiveInfo() {
  const network = useNetwork();
  const config = adaptiveConfig[network.level] || adaptiveConfig.medium;

  return (
    <div className="fixed bottom-5 left-5 z-[9999] w-[260px] rounded-2xl border border-slate-200 bg-white/90 p-4 text-sm shadow-2xl backdrop-blur">
      <h4 className="mb-3 font-bold text-slate-800">
        Adaptive System
      </h4>

      <div className="space-y-2 text-slate-600">
        <p>
          Network:{" "}
          <span className="font-bold text-blue-600">
            {network.level}
          </span>
        </p>

        <p>
          Type:{" "}
          <span className="font-semibold">
            {network.effectiveType}
          </span>
        </p>

        <p>
          Save Data:{" "}
          <span className="font-semibold">
            {network.saveData ? "On" : "Off"}
          </span>
        </p>

        <p>
          Animations:{" "}
          <span className="font-semibold">
            {config.animations ? "Enabled" : "Disabled"}
          </span>
        </p>

        <p>
          Autoplay:{" "}
          <span className="font-semibold">
            {config.autoplay ? "Enabled" : "Disabled"}
          </span>
        </p>

        <p>
          Video:{" "}
          <span className="font-semibold">
            {config.videoMode}
          </span>
        </p>

        <p>
          Images:{" "}
          <span className="font-semibold">
            {config.imageQuality}
          </span>
        </p>
      </div>
    </div>
  );
}