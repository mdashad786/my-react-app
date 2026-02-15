import React from "react";
import styles from "./VoterLogin.module.css";

const VoterLogin = () => {

  const connectWallet = async () => {
    if (window.ethereum) {
      try {
        const accounts = await window.ethereum.request({
          method: "eth_requestAccounts"
        });

        console.log("Connected:", accounts[0]);
        alert("Wallet Connected Successfully");

      } catch (error) {
        console.log(error);
      }
    } else {
      alert("Please install MetaMask!");
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h2>Voter Login</h2>
        <button className={styles.btn} onClick={connectWallet}>
          Connect MetaMask
        </button>
      </div>
    </div>
  );
};

export default VoterLogin;
