import { motion } from "framer-motion";
import galleryInterior from "@/assets/gallery-3.jpg";

const AboutSection = () => {
  return (
    <section id="about" className="py-24">
      <div className="container mx-auto grid items-center gap-16 px-6 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="mb-3 font-body text-sm font-medium uppercase tracking-[0.25em] text-primary">
            Our Story
          </p>
          <h2 className="mb-6 font-display text-4xl font-bold text-foreground md:text-5xl">
            Where Flavor <br />
            <span className="italic text-primary">Meets Art</span>
          </h2>
          <div className="divider-gold mb-6" />
          <p className="mb-4 font-body text-base font-light leading-relaxed text-muted-foreground">
            Born from a passion for culinary excellence, Aurum brings together the finest ingredients
            with innovative technique. Our chefs craft each dish as a masterpiece, blending global
            flavors with local heritage.
          </p>
          <p className="font-body text-base font-light leading-relaxed text-muted-foreground">
            The lounge is a sanctuary of sophistication — hand-crafted cocktails, ambient lighting,
            and an atmosphere designed for unforgettable evenings.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="overflow-hidden rounded-lg"
        >
          <img
            src={galleryInterior}
            alt="Elegant private dining room"
            className="h-[500px] w-full object-cover"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
