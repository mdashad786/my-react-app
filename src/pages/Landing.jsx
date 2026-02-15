import { useNavigate } from "react-router-dom";
import Nvabar from "../components/Navbar";
import Hero from "../components/Hero";
import Features from "../components/Features";

function Landing() {
  const navigate = useNavigate();

  return (
    <>
    <Nvabar />
    <Hero/>
    <Features/> 
    </>
     );
}

export default Landing;
