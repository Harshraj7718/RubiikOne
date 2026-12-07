// Sold-out dressing in the house palette: a rubber stamp that slams down
// and crossed tape. Shown once the edition is closed (SOLD_OUT in data/catalog.js).
import { useId } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Marquee } from "./motion.jsx";

const STAMP_RED = "#D2282C";

/** A large round "SOLD OUT" stamp with worn ink. It lands when scrolled into view; size it with a width class. */
export function Stamp({ className = "", rotate = -12, delay = 0.3 }) {
  const reduce = useReducedMotion();
  const id = useId().replace(/:/g, "");
  return (
    <div className={`pointer-events-none select-none ${className}`} role="img" aria-label="Sold out">
      {/* This outer box doesn't move or scale, so it is what the browser watches for "in view". */}
      <motion.div initial="up" whileInView="down" viewport={{ once: true, amount: 0.3 }}>
        <motion.svg
          viewBox="0 0 400 300"
          className="block w-full overflow-visible drop-shadow-[0_10px_24px_rgba(0,0,0,0.55)]"
          aria-hidden="true"
          variants={{
            up: reduce ? { opacity: 0, rotate } : { opacity: 0, scale: 2.4, rotate: rotate - 14 },
            down: { opacity: 1, scale: 1, rotate, transition: reduce ? { duration: 0.3 } : { delay, type: "spring", stiffness: 420, damping: 24, opacity: { delay, duration: 0.12 } } },
          }}
        >
          <defs>
            <path id={`${id}-top`} d="M 88 150 A 112 112 0 0 1 312 150" />
            <path id={`${id}-bottom`} d="M 74 150 A 126 126 0 0 0 326 150" />
            {/* Speckles where the ink didn't take */}
            <filter id={`${id}-wear`} x="0" y="0" width="100%" height="100%">
              <feTurbulence type="fractalNoise" baseFrequency="0.55" numOctaves="3" seed="8" />
              <feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 -9 0 0 6.4" />
            </filter>
            <mask id={`${id}-ink`} maskUnits="userSpaceOnUse" x="0" y="0" width="400" height="300">
              <rect width="400" height="300" filter={`url(#${id}-wear)`} />
            </mask>
          </defs>
          <g mask={`url(#${id}-ink)`}>
            <circle cx="200" cy="150" r="143" fill="rgba(42,0,1,0.22)" stroke={STAMP_RED} strokeWidth="7" />
            <circle cx="200" cy="150" r="133" fill="none" stroke={STAMP_RED} strokeWidth="2" />
            <circle cx="200" cy="150" r="98" fill="none" stroke={STAMP_RED} strokeWidth="2" />
            <g fill="#F4777A" fontFamily="Jost, sans-serif" fontSize="19" fontWeight="500" letterSpacing="5" textAnchor="middle">
              <text>
                <textPath href={`#${id}-top`} startOffset="50%">
                  RUBIIK ONE
                </textPath>
              </text>
              <text>
                <textPath href={`#${id}-bottom`} startOffset="50%">
                  NEVER REPEATED
                </textPath>
              </text>
            </g>
            <g fill={STAMP_RED}>
              {[-1, 0, 1].map((k) => (
                <path key={k} d="M0 -9 L6 0 L0 9 L-6 0 Z" transform={`translate(${200 + k * 26} ${84 + Math.abs(k) * 5})`} />
              ))}
              {[-1, 0, 1].map((k) => (
                <path key={k} d="M0 -9 L6 0 L0 9 L-6 0 Z" transform={`translate(${200 + k * 26} ${216 - Math.abs(k) * 5})`} />
              ))}
            </g>
            <rect x="4" y="106" width="392" height="88" fill="#A50003" stroke={STAMP_RED} strokeWidth="5" />
            <rect x="13" y="115" width="374" height="70" fill="none" stroke="#F9F9F9" strokeOpacity="0.75" strokeWidth="1.5" />
            <text x="200" y="172" textAnchor="middle" textLength="340" fill="#F9F9F9" fontFamily="Jost, sans-serif" fontSize="62" fontWeight="500">
              SOLD OUT
            </text>
          </g>
        </motion.svg>
      </motion.div>
    </div>
  );
}

/** Two strips of running tape crossing the full width of a section. */
export function SoldOutTape({ className = "" }) {
  const strip = "absolute -inset-x-[5%] top-1/2 py-3 font-sans text-sm font-medium uppercase tracking-[0.3em] shadow-[0_12px_30px_rgba(0,0,0,0.5)] sm:py-4 sm:text-lg";
  return (
    <div className={`relative h-36 sm:h-52 ${className}`} aria-hidden="true">
      <div className={`${strip} -translate-y-1/2 rotate-[3deg] bg-night-900 text-gold-light`}>
        <Marquee items={["Edition closed", "Never repeated", "Edition closed", "Never repeated"]} speed={60} />
      </div>
      <div className={`${strip} -translate-y-1/2 -rotate-[3deg] bg-gold text-night [&_.bg-gold]:![background:#A50003]`}>
        <Marquee items={["Sold out", "RUBIIK ONE", "Sold out", "RUBIIK ONE", "Sold out"]} speed={45} />
      </div>
    </div>
  );
}
