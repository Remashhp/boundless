import styles from "./Button.module.css";

function Button({ children , onClick , variant ,}) {

return(

<button 
className={`${styles.button} ${styles[variant]?styles[variant] :styles.primary}`}
onClick={onClick}
>
{children}
</button>
)

}
export default Button;

