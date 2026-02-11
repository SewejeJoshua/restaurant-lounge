import { motion } from "framer-motion";
import heroImage from "@/assets/hero-restaurant.jpg";

const HeroSection = ({ onReserve }: { onReserve: () => void }) => {
  return (
    <section id="home" className="relative flex min-h-screen items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      <div className="absolute inset-0" style={{ background: "var(--hero-overlay)" }} />

      <div className="relative z-10 px-6 text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="mb-4 font-body text-sm font-medium uppercase tracking-[0.3em] text-primary"
        >
          Restaurant & Lounge
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="mb-6 font-display text-5xl font-bold leading-tight text-foreground md:text-7xl lg:text-8xl"
        >
          Taste the <span className="text-gold-gradient italic">Extraordinary</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="mx-auto mb-10 max-w-lg font-body text-base font-light leading-relaxed text-foreground/70 md:text-lg"
        >
          An exquisite dining experience where culinary artistry meets timeless elegance.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center"
        >
          <button
            onClick={onReserve}
            className="bg-gold-gradient rounded px-8 py-3 font-body text-sm font-semibold uppercase tracking-widest text-primary-foreground transition-opacity hover:opacity-90"
          >
            Reserve a Table
          </button>
          <a
            href="#menu"
            className="rounded border border-primary/30 px-8 py-3 font-body text-sm font-semibold uppercase tracking-widest text-primary transition-colors hover:border-primary hover:bg-primary/10"
          >
            Explore Menu
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
