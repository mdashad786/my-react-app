import React from "react";
import styles from "./VoterLogin.module.css";

const VoterLogin = () => {
  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h2>Voter Login</h2>
        <button className={styles.btn} onClick={() => window.ethereum.request({ method: "eth_requestAccounts" })}>Connect MetaMask</button>
      </div>
    </div>
  );
};

export default VoterLogin;
