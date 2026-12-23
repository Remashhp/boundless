import { motion } from "framer-motion";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import plusIcon from "../../assets/plus_icon.png";
import MembershipPlanCard from "../ui/MembershipPlanCard/MembershipPlanCard";
import "./JoinToday.css";

function JoinToday() {
const navigate = useNavigate();

    //array destructuring
const [billingCycle , setBillingCycle] = useState("monthly");


const plusPrice = billingCycle === "monthly" ? "15 SAR" : "150 SAR";

const plusPeriod = billingCycle === "monthly" ? "/MO" : "/YEAR";


return(
    <section className="join-today" id="join-today" aria-labelledby="join-today-title">
      <motion.header
        className="join-today__header"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.35 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
      >
        <span>MEMBERSHIP</span>
        <h2 id="join-today-title">JOIN TODAY</h2>
<div className="join-today__toggle">
        <button className={`toggle-button-monthly ${
  billingCycle === "monthly" ? "active" : ""
}`} onClick={() => setBillingCycle("monthly")}  >

    Monthly

        </button>


        <button className={`toggle-button-annual ${
  billingCycle === "annual" ? "active" : ""
}`} onClick={() => setBillingCycle("annual")}>
        Annual

          <span className="join-today__toggle-button-discount">Save 30SAR</span>
        </button>
      </div>
            </motion.header>

      

      
      <div className="join-today__plans">
         <motion.div
          className="join-today__plan"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.45, delay: 0.1, ease: "easeOut" }}
        >
         <MembershipPlanCard
        variant="free"
        title="free Plan"
        description="Full access to all Beginner Sports & Physical Fitness tracks"
        price="$0/month"
        features={["Unlimited access to beginner courses", "Core posture and safety checkpoints", "Track your progress step by step"]}
        buttonText="START FREE"
        onClick={() => navigate("/sign-up")}
        />
        </motion.div>


        <motion.div
          className="join-today__plan"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
        >
        <MembershipPlanCard
        variant="plus"
        title="Plus Plan"
        description="Unlock Intermediate & Advanced tracks"
        icon= {plusIcon}
        price={plusPrice}
        period={plusPeriod}
        features={["Unlimited access to intermediate and advanced courses", "Core posture and safety checkpoints", "Track your progress step by step"]}
        buttonText="JOIN PLUS"
        onClick={() => navigate("/sign-up")}
        />
        </motion.div>

       
      </div>

   </section>

)


}

export default JoinToday;



