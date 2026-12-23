import { Route, Routes } from "react-router-dom";
import LandingPage from "./pages/LandingPage/LandingPage";
import SignUpPage from "./pages/SignUpPage/SignUpPage";
import ContactUsPage from "./pages/ContactUsPage/ContactUsPage";
import RollerSkatingPage from "./pages/RollerSkatingPage/RollerSkatingPage";
import IceSkatingPage from "./pages/IceSkatingPage/IceSkatingPage";
import PhysicalFitnessPage from "./pages/PhysicalFitnessPage/PhysicalFitnessPage";
import PrivacyPolicyPage from "./pages/PrivacyPolicyPage/PrivacyPolicyPage";
import CookiePreferencesPage from "./pages/CookiePreferencesPage/CookiePreferencesPage";


function App() {

  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/sign-up" element={<SignUpPage />} />
      <Route path="/contact-us" element={<ContactUsPage />} />
      <Route path="/skills/roller-skating" element={<RollerSkatingPage />} />
      <Route path="/skills/ice-skating" element={<IceSkatingPage />} />
      <Route path="/skills/physical-fitness" element={<PhysicalFitnessPage />} />
      <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
      <Route path="/cookie-preferences" element={<CookiePreferencesPage />} />
    </Routes>
  )
}

export default App
