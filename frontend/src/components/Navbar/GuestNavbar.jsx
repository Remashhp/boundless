import { useNavigate } from "react-router-dom";
import logo from "../../assets/boundlessLogo.png";
import Button from "../ui/Button/Button";
import "./GuestNavbar.css";

function GuestNavbar (){
  const navigate = useNavigate();

    return(
<div className="navbar">
  <img src={logo} alt="Boundless logo" className="logo" />

  <nav className="navbar-links">
    <a href="#how-it-works">How It Works</a>
    <a href="#about-us">About Us</a>
    <a href="#disciplines">Skills</a>
    <a href="#join-today">Subscription</a>
  </nav>
  <Button variant="primary" onClick={() => navigate("/sign-up")}>
   SIGN UP
  </Button>
</div>

    )
}

export default GuestNavbar;
