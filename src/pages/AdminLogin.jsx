import React from "react";
import { useNavigate } from "react-router-dom";
import styles from "./AdminLogin.module.css";

const AdminLogin = () => {
  const navigate = useNavigate();
  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h2>Admin Login</h2>
        <input type="text" placeholder="Username" />
        <input type="password" placeholder="Password" />
        <button className={styles.btn} onClick={() => navigate("/Admindashboard")}>Login</button>
      </div>
    </div>
  );
};

export default AdminLogin;
