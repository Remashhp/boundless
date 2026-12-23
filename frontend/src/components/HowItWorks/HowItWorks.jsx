import FeatureItem from "../HeroSection/FeatureItem";
import { motion } from "framer-motion";
import "./HowItWorks.css";
function HowItWorks() {
return (
    <div className="how-it-works" id="how-it-works">
        <motion.div
            className="how-it-works__intro"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.35 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
        >
            <h3> HOW BOUNDLESS Works</h3>
            <h1>
                STEP-BY-STEP MASTERY
                BUILT FOR BEGINNERS
            </h1>
            <p>
                Boundless breaks every skill into four clear stages. You always know
                what to practice today, how to check your form, and when you are ready
                to level up.
            </p>

        </motion.div>
        
        <motion.div
            className="features-container"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
        >
            <FeatureItem
            title="STEP-BY-STEP VIDEOS"
            description="Watch each movement in detail and practice one step at a time."
            />
             <FeatureItem
            title="STEP-BY-STEP VIDEOS"
            description="Watch each movement in detail and practice one step at a time."
            />
             <FeatureItem
            title="STEP-BY-STEP VIDEOS"
            description="Watch each movement in detail and practice one step at a time."
            />
        </motion.div>

        
    </div>
)


}


export default HowItWorks;
