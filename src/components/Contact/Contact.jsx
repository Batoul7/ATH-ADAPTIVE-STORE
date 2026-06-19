import ContactCard from "./ContactCard";
import ContactForm from "./ContactForm";
import {
  faLocationDot,
  faEnvelope,
  faPhone,
} from "@fortawesome/free-solid-svg-icons";

import { useNetwork } from "../../context/NetworkContext";
import adaptiveConfig from "../../config/adaptiveConfig";

const contactCardData = [
  {
    icon: faLocationDot,
    title: "Address",
    text: "New York, NY 535022",
  },
  {
    icon: faPhone,
    title: "Call Us",
    text: "+1 5589 55488 55",
  },
  {
    icon: faEnvelope,
    title: "Email Us",
    text: "info@example.com",
  },
];

const Contact = () => {
  const { level } = useNetwork();
  const config = adaptiveConfig[level] || adaptiveConfig.medium;
  const animationsEnabled = config.animations;

  const showMapIframe = level !== "low";

  return (
    <section className="bg-slate-50 pb-16">
      <div
        className={`h-[360px] w-full overflow-hidden ${
          animationsEnabled ? "contact-map-animate" : ""
        }`}
      >
        {showMapIframe ? (
          <iframe
            title="Store Location"
            src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d96778.43262902627!2d-73.998241!3d40.710839!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25a22a3bda30d%3A0xb89d1fe6bc499443!2sDowntown%20Conference%20Center!5e0!3m2!1sen!2sus!4v1725563061883!5m2!1sen!2sus"
            className="h-full w-full border-0 grayscale-[20%]"
            loading="lazy"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-blue-950 px-5 text-center">
            <div>
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-blue-600 text-white">
                <span className="text-2xl">📍</span>
              </div>

              <h3 className="mb-3 text-2xl font-extrabold text-white">
                Store Location
              </h3>

              <p className="mx-auto mb-5 max-w-xl leading-7 text-slate-300">
                The interactive map is disabled on slow networks to reduce data
                usage and improve loading performance.
              </p>

              <a
                href="https://www.google.com/maps"
                target="_blank"
                rel="noreferrer"
                className="inline-flex rounded-full bg-blue-600 px-6 py-3 font-semibold text-white"
              >
                Open Map
              </a>
            </div>
          </div>
        )}
      </div>

      <div
        className={`container mx-auto mt-10 px-5 ${
          animationsEnabled ? "contact-content-animate" : ""
        }`}
      >
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <div>
            <ContactCard data={contactCardData} />
          </div>

          <div>
            <ContactForm />
          </div>
        </div>
      </div>

      <style>
        {`
          .contact-map-animate {
            animation: contactFade 0.7s ease-out both;
          }

          .contact-content-animate {
            animation: contactFadeUp 0.75s ease-out 0.1s both;
          }

          @keyframes contactFade {
            from {
              opacity: 0;
            }
            to {
              opacity: 1;
            }
          }

          @keyframes contactFadeUp {
            from {
              opacity: 0;
              transform: translateY(22px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
        `}
      </style>
    </section>
  );
};

export default Contact;