import React from "react";
import { useNavigate } from "react-router-dom";
import styles from "./LoginSelect.module.css";

function LoginSelect() {
  const navigate = useNavigate();

  return (
    <div className={styles.container}>
      
      <div className={styles.overlay}></div>

      <div className={styles.content}>
        <h1 className={styles.title}>Welcome Back</h1>
        <p className={styles.subtitle}>
          Select how you want to access SecureVote
        </p>

        <div className={styles.cardContainer}>
          
          {/* Admin Card */}
          <div
            className={styles.card}
            onClick={() => navigate("/AdminLogin")}
          >
            <div className={styles.icon}>🛡</div>
            <h2>Admin Login</h2>
            <p>
              Manage elections, approve voters, and control blockchain voting.
            </p>
            <button className={styles.button}>Access Admin Panel</button>
          </div>

          {/* Voter Card */}
          <div
            className={styles.card}
            onClick={() => navigate("/VoterLogin")}
          >
            <div className={styles.icon}>🗳</div>
            <h2>Voter Login</h2>
            <p>
              Connect your wallet and participate in secure decentralized voting.
            </p>
            <button className={styles.button}>Login as Voter</button>
          </div>

        </div>
      </div>
    </div>
  );
}

export default LoginSelect;
