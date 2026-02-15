import { useNavigate } from "react-router-dom";
const Hero = () => {
  const navigate = useNavigate();
  return (
    <section className="hero">
      <p className="subtitle">BE A PART OF DECISION!</p>

      <h1>
        Your Voice, Your Vote, Your Future
      </h1>
      <br />
      <p className="description">
        A secure, transparent, and easy-to-use voting platform
        that empowers every citizen to participate in democracy.
      </p>

      <button className="register-btn" onClick={() => navigate("/register")}>Register Now</button><br />
      
         



    </section>
  );
};

export default Hero;
