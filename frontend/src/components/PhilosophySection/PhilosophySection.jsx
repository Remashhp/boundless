import { Zap } from "lucide-react";
import { motion } from "framer-motion";
import Button from "../ui/Button/Button";
import "./PhilosophySection.css";

function PhilosophySection() {
  return (
    <section className="philosophy-section">
      <motion.div
        className="philosophy-section__content"
        initial={{ opacity: 0, x: -28 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: false, amount: 0.3 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
      >
        <span className="philosophy-section__eyebrow">BOUNDLESS PHILOSOPHY</span>
        <h2>CURRENT ABILITY IS A STARTING POINT, NOT A CEILING.</h2>
        <p>
          Boundless is not about chasing a look. It is about learning a skill,
          building capability, and discovering what becomes possible through
          repetition.
        </p>
      </motion.div>

      <motion.aside
        className="philosophy-section__card"
        initial={{ opacity: 0, x: 28 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: false, amount: 0.3 }}
        transition={{ duration: 0.45, delay: 0.08, ease: "easeOut" }}
      >
        <div className="philosophy-section__card-title">
          <Zap size={28} aria-hidden="true" />
          <h3>UNLOCK YOUR POWER</h3>
        </div>

        <p>
          Rest is part of the work. Come back stronger. Every milestone
          unlocked builds lasting confidence on wheels, blades, and the floor.
        </p>

        <Button variant="primary">KEEP GOING</Button>
      </motion.aside>
    </section>
  );
}

export default PhilosophySection;
