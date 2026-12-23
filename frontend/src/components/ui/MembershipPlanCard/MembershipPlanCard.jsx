import Button from "../Button/Button";
import styles from "./MembershipPlanCard.module.css";
function MembershipPlanCard({
  variant,
  description,
  title,
  price,
  period,
  features = [],
  buttonText,
  onClick,
  icon,
}) {
  return (
    <div
      className={`${styles["plan-card"]} ${
        styles[`plan-card--${variant}`] || styles["plan-card--free"]
      }`}
    >
      {variant === "plus" && icon && (
        <div className={styles["plan-card__brand"]}>
          {" "}
          <img src={icon} alt="" />{" "}
        </div>
      )}
      <p className={styles["plan-card__label"]}>{title}</p>
      <h3 className={styles["plan-card__description"]}>{description}</h3>
      <p className={styles["plan-card__price"]}>
        {price}
        <span>{period}</span>
      </p>
      <div className={styles["plan-features"]}>
        {features.map((feature, index) => (
          <p key={index}>{feature}</p>
        ))}
      </div>
      <Button variant="primary" onClick={onClick}>
        {buttonText}
      </Button>
    </div>
  );
}

export default MembershipPlanCard;
