import React from "react";
import "./CategoriesSection.css";
import { motion } from "framer-motion";

const categories = [
  { name: "Pendant", image: "/image/ring.jpg" },
  { name: "Rings", image: "/image/ring.jpg" },
  { name: "Necklaces", image: "/image/necklace.jpg" },
  { name: "Bracelets", image: "/image/ring.jpg" },
  { name: "Earrings", image: "/image/earring.jpg" },
  { name: "Charms & Dangles", image: "/image/necklace.jpg" },
  { name: "Bangles", image: "/image/ring.jpg" },
   { name: "Bracelets", image: "/image/ring.jpg" },
  { name: "Earrings", image: "/image/earring.jpg" },
  { name: "Charms & Dangles", image: "/image/necklace.jpg" },
  { name: "Bangles", image: "/image/ring.jpg" },
];

const CategoriesSection = () => {
  return (
    <section className="categories-section">
      <motion.h2
        className="section-title"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        Popular Categories
      </motion.h2>

      <div className="categories-scroll">
        {categories.map((cat, i) => (
          <motion.div
            key={i}
            className="category-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            viewport={{ once: true }}
          >
            <div className="category-image">
              <img src={cat.image} alt={cat.name} />
            </div>
            <p>{cat.name}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default CategoriesSection;
