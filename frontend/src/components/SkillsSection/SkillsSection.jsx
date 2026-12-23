import SkillCard from "../ui/SkillCard/SkillCard";
import { motion } from "framer-motion";
import "./SkillsSection.css";
import iceSkatingImage from "../../assets/Images/Skills/iceskating.png";
import Bridge from "../../assets/Images/Skills/Bridge.png";


function SkillsSection() {
  return (
    <section className="skills-section" id="disciplines">
      <motion.div
        className="skills-section__heading"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.3 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
      >
        <div>
          <span className="skills-section__eyebrow">SPORTS &amp; PHYSICAL FITNESS</span>
          <h2>CHOOSE YOUR SKILL</h2>
        </div>

        <p>
          Beginner skills are free with all steps included. Unlock Intermediate
          and Advanced tracks with Plus.
        </p>
      </motion.div>

      <div className="skills-section__grid">
        <SkillCard
          image="https://images.unsplash.com/photo-1770681413357-f7adb2efcdfa?auto=format&fit=crop&fm=jpg&q=80&w=1200"
          category="SPORTS"
          level="BEGINNER"
          steps="4"
          title="Inline skating"
          description="Build athletic stance, smooth weight transfer, reliable T-stops, and fluid urban crossovers."
          access="Free"
          animationDelay={0}
        />

        <SkillCard
          image={iceSkatingImage}
          category="SPORTS"
          level="BEGINNER"
          steps="4"
          title="Ice Skating"
          description="Master deep knee bend, inside and outside blade edges, hockey stops, and backward glides."
          access="Free"
          animationDelay={0.1}
        />

        <SkillCard
          image={Bridge}
          category="PHYSICAL FITNESS"
          level="INTERMEDIATE"
          steps="4"
          title="Bridge"
          description="Unlock thoracic mobility, shoulder extension, and hip drive to hold a strong, pain-free bridge."
          access="Plus+"
          variant="intermediate"
          animationDelay={0.2}
        />
      </div>
    </section>
  );
}

export default SkillsSection;
