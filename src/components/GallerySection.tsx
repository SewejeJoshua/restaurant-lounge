import { motion } from "framer-motion";
import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import gallery4 from "@/assets/gallery-4.jpg";

const images = [
  { src: gallery1, alt: "Lounge bar area", className: "col-span-2 row-span-2" },
  { src: gallery2, alt: "Chocolate dessert", className: "" },
  { src: gallery4, alt: "Craft cocktail", className: "" },
  { src: gallery3, alt: "Private dining", className: "col-span-2" },
];

const GallerySection = () => {
  return (
    <section id="gallery" className="py-24">
      <div className="container mx-auto px-6">
        <div className="mb-16 text-center">
          <p className="mb-3 font-body text-sm font-medium uppercase tracking-[0.25em] text-primary">
            Visual Journey
          </p>
          <h2 className="font-display text-4xl font-bold text-foreground md:text-5xl">
            The <span className="italic text-primary">Experience</span>
          </h2>
          <div className="divider-gold mx-auto mt-6" />
        </div>

        <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {images.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className={`group overflow-hidden rounded-lg ${img.className}`}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
