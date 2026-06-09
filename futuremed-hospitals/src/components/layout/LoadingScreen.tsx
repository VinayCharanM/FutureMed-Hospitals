import { motion } from "framer-motion";

export default function LoadingScreen() {
  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center" style={{ background: "#0B0F1A" }}>
      {/* Luxury grid */}
      <div className="absolute inset-0 opacity-40" style={{
        backgroundImage: "linear-gradient(rgba(201,168,76,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(201,168,76,0.04) 1px, transparent 1px)",
        backgroundSize: "48px 48px"
      }} />

      <motion.div
        initial={{ scale: 0.85, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="relative flex items-center justify-center"
      >
        {/* Gold pulse rings */}
        <motion.div
          animate={{ scale: [1, 1.8], opacity: [0.4, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeOut" }}
          className="absolute w-20 h-20 border border-[#C9A84C]/40 rounded-full"
        />
        <motion.div
          animate={{ scale: [1, 1.8], opacity: [0.3, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeOut", delay: 0.5 }}
          className="absolute w-20 h-20 border border-[#C9A84C]/25 rounded-full"
        />

        {/* Gold cross logo */}
        <div className="relative w-20 h-20 border border-[#C9A84C]/40 flex items-center justify-center z-10"
          style={{ background: "rgba(201,168,76,0.08)", boxShadow: "0 0 40px rgba(201,168,76,0.15)" }}>
          <svg viewBox="0 0 24 24" className="w-8 h-8">
            <path d="M12 2L12 22M2 12L22 12" stroke="#C9A84C" strokeWidth="2.5" strokeLinecap="square"/>
          </svg>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25, duration: 0.5 }}
        className="mt-7 flex flex-col items-center"
      >
        <h1 className="text-xl font-bold tracking-[0.2em] text-white uppercase" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
          FutureMed
        </h1>
        <span className="text-[9px] font-semibold text-[#C9A84C] uppercase tracking-[0.4em] mt-1">Hospitals</span>
        {/* Gold loading bar */}
        <motion.div
          className="mt-5 h-[1px] bg-gradient-to-r from-transparent via-[#C9A84C] to-transparent"
          initial={{ width: 0, opacity: 0 }}
          animate={{ width: 80, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8, ease: "easeInOut" }}
        />
      </motion.div>
    </div>
  );
}
