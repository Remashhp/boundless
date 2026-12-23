import { ArrowRight, LockKeyhole } from "lucide-react";
import { motion } from "framer-motion";
import "./SkillCard.css";

function SkillCard({
  image,
  category,
  level,
  steps,
  title,
  description,
  access,
  variant = "beginner",
  animationDelay = 0,
}) {
  const isPlus = variant === "intermediate";

  return (
    <motion.article
      className={`skill-card skill-card--${variant}`}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      viewport={{ once: false, amount: 0.2 }}
      transition={{ duration: 0.45, delay: animationDelay, ease: "easeOut" }}
    >
      <img className="skill-card__image" src={image} alt={title} />

      <div className="skill-card__content">
        <div className="skill-card__meta">
          <span>{category}</span>
          <span className="skill-card__level">{level}</span>
        </div>

        <div className="skill-card__title-row">
          <h3>{title}</h3>
          <span className="skill-card__steps">{steps} STEPS</span>
        </div>

        <p>{description}</p>

        <div className="skill-card__footer">
          <span className="skill-card__access">
            {isPlus && <LockKeyhole size={14} aria-hidden="true" />}
            {access}
          </span>

          <button type="button" className="skill-card__action">
            VIEW STEPS <ArrowRight size={18} aria-hidden="true" />
          </button>
        </div>
      </div>
    </motion.article>
  );
}

export default SkillCard;
