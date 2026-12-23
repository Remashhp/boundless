import "./AboutSection.css";
import { motion } from "framer-motion";

function AboutSection() {
  return (
    <section className="about-section" id="about-us">
      <motion.div
        className="about-section__content"
        initial={{ opacity: 0, x: -28 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: false, amount: 0.3 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <span className="about-section__eyebrow">ABOUT US</span>
        <h2>A PLATFORM FOR WHAT YOUR BODY CAN DO</h2>
        <p>
          Boundless exists to help people discover physical capability through
          structured practice. Whether you are lacing up skates for the first
          time or working toward your first bridge, we make progress visible,
          safe, and rewarding.
        </p>
      </motion.div>

      <motion.img
        className="about-section__image"
        src="https://unsplash.com/photos/selWWrPDkoc/download?force=true&w=1200"
        alt="Athletes practicing movement skills outdoors"
        initial={{ opacity: 0, x: 28 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: false, amount: 0.3 }}
        transition={{ duration: 0.5, delay: 0.08, ease: "easeOut" }}
      />
    </section>
  );
}

export default AboutSection;
