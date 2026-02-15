import { useNavigate } from "react-router-dom";
const Navbar = () => {
  const navigate = useNavigate();

  return (
    
    <nav className="navbar">
      <div className="logo"><img src="logo.svg" alt="" /></div>

      <ul className="nav-links">
        <li>Home</li>
        <li>About</li>
        <li>Login</li>
        <li>Contact</li>
      </ul>

      <button className="login-btn" onClick={() => navigate("/LoginSelect")}>Login</button>
    </nav>
  );
};

export default Navbar;
