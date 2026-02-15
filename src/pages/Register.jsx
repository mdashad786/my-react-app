import styles from "./Register.module.css";

export default function Register() {
  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h2>Voter Registration</h2>

        <input type="text" placeholder="Full Name" />
        <input type="text" placeholder="Unique ID (Aadhaar/College ID)" />
        <input type="text" value="0x1234...abcd" disabled />

        <button>Submit for Verification</button>
        <p className={styles.status}>Status: Pending Approval</p>
      </div>
    </div>
  );
}
