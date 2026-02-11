import { motion } from "framer-motion";
import meal1 from "@/assets/meal-1.jpg";
import meal2 from "@/assets/meal-2.jpg";
import meal3 from "@/assets/meal-3.jpg";

const meals = [
  {
    name: "Wagyu Filet",
    desc: "A5 wagyu with red wine jus, truffle pomme purée",
    price: "$68",
    image: meal1,
  },
  {
    name: "Grilled Lobster Tail",
    desc: "Butter-poached lobster, citrus beurre blanc",
    price: "$54",
    image: meal2,
  },
  {
    name: "Truffle Tagliatelle",
    desc: "Hand-rolled pasta, black truffle, aged parmesan",
    price: "$42",
    image: meal3,
  },
];

const FeaturedMeals = () => {
  return (
    <section id="menu" className="bg-secondary py-24">
      <div className="container mx-auto px-6">
        <div className="mb-16 text-center">
          <p className="mb-3 font-body text-sm font-medium uppercase tracking-[0.25em] text-primary">
            Signature Dishes
          </p>
          <h2 className="font-display text-4xl font-bold text-foreground md:text-5xl">
            Featured <span className="italic text-primary">Menu</span>
          </h2>
          <div className="divider-gold mx-auto mt-6" />
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {meals.map((meal, i) => (
            <motion.div
              key={meal.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="group overflow-hidden rounded-lg bg-card"
            >
              <div className="overflow-hidden">
                <img
                  src={meal.image}
                  alt={meal.name}
                  className="h-72 w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="p-6">
                <div className="mb-2 flex items-center justify-between">
                  <h3 className="font-display text-xl font-semibold text-foreground">
                    {meal.name}
                  </h3>
                  <span className="font-display text-lg font-semibold text-primary">
                    {meal.price}
                  </span>
                </div>
                <p className="font-body text-sm font-light text-muted-foreground">{meal.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedMeals;
