import heroVideo from "../../assets/heroVideo.mp4";
import Button from "../ui/Button/Button";
import FeatureItem from "./FeatureItem";
import "./HeroSection.css";
import { Play } from "lucide-react";
import { useNavigate } from "react-router-dom";

function HeroSection(){
const navigate = useNavigate();
return(
<div className="hero-section-container">
<video
    className="hero-video"
    src={heroVideo}
    autoPlay
    loop
    muted
    playsInline
    aria-hidden="true"
/>

<h1 className="hero-title"> BUILT TO GO BEYOND</h1>
<p>Learn a new movement skill with Boundless. Follow clear steps and track your progress 
as you work toward mastery. Explore roller skating, ice skating, flexibility, and calisthenics.
</p>


<div className="hero-buttons">
<Button variant="primary" onClick={() => navigate("/sign-up")}>
<Play size={18} />
Get Started
</Button>
<Button variant="secondary">
Explore
</Button>
</div>

<FeatureItem 
title="STEP-BY-STEP VIDEOS"
description="Watch each movement in detail and practice one step at a time."
/>
<FeatureItem 
title="SAFETY GUIDELINES"
description="Learn what gear you need and how to practice each skill safely."
/>
<FeatureItem 
title="FREEDOM"
description="See your training time, sessions, and completed skills at a glance."
/>


</div>
)

}

export default HeroSection;
