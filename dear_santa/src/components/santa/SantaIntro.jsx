import { motion } from "framer-motion";

export default function SantaIntro({ onEnter }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-b from-sky-900 via-sky-950 to-black overflow-hidden">
      
      {/* Santa Image (from public folder) */}
      <motion.img
        src="/santa.png"
        alt="Santa"
        initial={{ y: -300, opacity: 0, scale: 0.8 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        transition={{ duration: 1.4, ease: "easeOut" }}
        className="w-44 md:w-64 drop-shadow-2xl"
      />

      {/* Text + Button */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-20 text-center px-4"
      >
        <h1 className="text-2xl md:text-4xl font-bold text-white mb-2">
          Ho Ho Ho! 🎄
        </h1>

        <p className="text-white/80 mb-6 max-w-xs mx-auto">
          Dear Santa is listening…  
          what’s your Christmas wish?
        </p>

        <button
          onClick={onEnter}
          className="bg-red-600 hover:bg-red-700 active:scale-95 transition text-white px-7 py-3 rounded-full shadow-lg"
        >
          Enter Wonderland ✨
        </button>
      </motion.div>

    </div>
  );
}
