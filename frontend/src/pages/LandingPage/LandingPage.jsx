import HeroSection from '../../components/HeroSection/HeroSection';
import GuestNavbar from '../../components/Navbar/GuestNavbar';
import HowItWorks from '../../components/HowItWorks/HowItWorks';
import AboutSection from '../../components/AboutSection/AboutSection';
import SkillsSection from '../../components/SkillsSection/SkillsSection';
import JoinToday from '../../components/JoinToday/JoinToday';
import PhilosophySection from '../../components/PhilosophySection/PhilosophySection';
import Footer from '../../components/Footer/Footer';

function LandingPage (){
return(
<div>
<GuestNavbar />
<HeroSection />
<HowItWorks />
<AboutSection />
<SkillsSection />
<JoinToday />
<PhilosophySection />
<Footer />
</div>


)


}

export default LandingPage;
