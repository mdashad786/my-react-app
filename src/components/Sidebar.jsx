import styles from "./Sidebar.module.css";

export default function Sidebar() {
  return (
    <div className={styles.sidebar}>
      <h2 className={styles.logo}>SecureVote</h2>

      <nav>
        <ul>
          <li>Dashboard</li>
          <li>Pending Users</li>
          <li>Candidates</li>
          <li>Election Control</li>
          <li className={styles.logout}>Logout</li>
        </ul>
      </nav>
    </div>
  );
}
