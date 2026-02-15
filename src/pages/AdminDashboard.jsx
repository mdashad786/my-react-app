// import React, { useState, useEffect } from "react";
// import styles from "./AdminDashboard.module.css";
// import { connectWallet } from "../components/utils/connectWallet";
// import { useNavigate } from "react-router-dom";

// const ADMIN_WALLET = "0xYourAdminWalletHere"; // replace later

// const AdminDashboard = () => {
//   const [active, setActive] = useState("dashboard");
//   const [wallet, setWallet] = useState(null);
//   const [showModal, setShowModal] = useState(false);
//   const navigate = useNavigate();

//   useEffect(() => {
//     // Example protected route check
//     const role = localStorage.getItem("role");
//     if (role !== "ADMIN") {
//       navigate("/");
//     }
//   }, [navigate]);

//   const handleConnect = async () => {
//     const connected = await connectWallet();
//     if (!connected) return;

//     if (connected.toLowerCase() !== ADMIN_WALLET.toLowerCase()) {
//       alert("Not authorized admin wallet");
//       return;
//     }

//     setWallet(connected);
//   };

//   const handleLogout = () => {
//     localStorage.clear();
//     navigate("/");
//   };

//   return (
//     <div className={styles.wrapper}>
      
//       {/* Sidebar */}
//       <aside className={styles.sidebar}>
//         <div className={styles.logo}>🔐 SecureVote</div>

//         <ul>
//           <li
//             className={active === "dashboard" ? styles.active : ""}
//             onClick={() => setActive("dashboard")}
//           >
//             Dashboard
//           </li>
//           <li
//             className={active === "candidates" ? styles.active : ""}
//             onClick={() => setActive("candidates")}
//           >
//             Candidate Management
//           </li>
//           <li
//             className={active === "pending" ? styles.active : ""}
//             onClick={() => setActive("pending")}
//           >
//             Pending Voters
//           </li>
//           <li
//             className={active === "election" ? styles.active : ""}
//             onClick={() => setActive("election")}
//           >
//             Election Control
//           </li>
//         </ul>

//         <button className={styles.logout} onClick={handleLogout}>
//           Logout
//         </button>
//       </aside>

//       {/* Main Area */}
//       <div className={styles.main}>

//         {/* Top Bar */}
//         <div className={styles.topbar}>
//           <div></div>
//           <div className={styles.walletSection}>
//             <span>
//               {wallet ? "🟢 Wallet Connected" : "🔴 Wallet Not Connected"}
//             </span>
//             <button onClick={handleConnect} className={styles.connectBtn}>
//               {wallet ? "Connected" : "Connect Wallet"}
//             </button>
//           </div>
//         </div>

//         {/* Content */}
//         <div className={styles.content}>
//           {active === "dashboard" && (
//             <div className={styles.analytics}>
//               <div className={styles.card}>Total Voters: 120</div>
//               <div className={styles.card}>Approved: 95</div>
//               <div className={styles.card}>Candidates: 4</div>
//               <div className={styles.card}>Election: Active</div>
//             </div>
//           )}

//           {active === "candidates" && (
//             <>
//               <h2>Candidate Management</h2>
//               <button
//                 className={styles.primaryBtn}
//                 onClick={() => setShowModal(true)}
//               >
//                 Add Candidate
//               </button>
//             </>
//           )}

//           {active === "pending" && (
//             <>
//               <h2>Pending Voters</h2>
//               <div className={styles.row}>
//                 <span>Ashad - 0xA3F...92D</span>
//                 <button className={styles.approveBtn}>Approve</button>
//               </div>
//             </>
//           )}

//           {active === "election" && (
//             <>
//               <h2>Election Control</h2>
//               <button className={styles.startBtn}>Start Election</button>
//               <button className={styles.endBtn}>End Election</button>
//             </>
//           )}
//         </div>
//       </div>

//       {/* Modal */}
//       {showModal && (
//         <div className={styles.modalOverlay}>
//           <div className={styles.modal}>
//             <h3>Add Candidate</h3>
//             <input type="text" placeholder="Candidate Name" />
//             <div className={styles.modalBtns}>
//               <button
//                 className={styles.primaryBtn}
//                 onClick={() => setShowModal(false)}
//               >
//                 Add
//               </button>
//               <button
//                 className={styles.cancelBtn}
//                 onClick={() => setShowModal(false)}
//               >
//                 Cancel
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default AdminDashboard;
import React, { useState } from "react";
import styles from "./AdminDashboard.module.css";

function AdminDashboard() {
  const [activeSection, setActiveSection] = useState("dashboard");

  // ===== BACKEND PLACEHOLDERS =====
  // TODO: Fetch pending voters from Spring Boot API
  // TODO: Fetch election stats from blockchain
  // TODO: Connect admin wallet using Web3
  // TODO: Verify admin wallet address

  return (
    <div className={styles.container}>
      
      {/* Sidebar */}
      <aside className={styles.sidebar}>
        <div className={styles.logo}>
          SecureVote
        </div>

        <nav>
          <ul>
            <li onClick={() => setActiveSection("dashboard")}>Dashboard</li>
            <li onClick={() => setActiveSection("candidates")}>Candidate Management</li>
            <li onClick={() => setActiveSection("voters")}>Pending Voter Approval</li>
            <li onClick={() => setActiveSection("control")}>Election Control</li>
          </ul>
        </nav>
      </aside>

      {/* Main Content */}
      <div className={styles.main}>

        {/* Topbar */}
        <header className={styles.topbar}>
          <div className={styles.walletStatus}>
            Wallet: Not Connected
          </div>
          <button className={styles.connectBtn}>
            Connect Wallet
          </button>
        </header>

        {/* Content Area */}
        <section className={styles.content}>
          {activeSection === "dashboard" && (
            <div>
              <h2>Election Overview</h2>
              <div className={styles.cards}>
                <div className={styles.card}>
                  <h3>Total Voters</h3>
                  <p>120</p>
                  {/* TODO: Replace with real data */}
                </div>
                <div className={styles.card}>
                  <h3>Approved Voters</h3>
                  <p>90</p>
                </div>
                <div className={styles.card}>
                  <h3>Election Status</h3>
                  <p>Not Started</p>
                </div>
              </div>
            </div>
          )}

          {activeSection === "candidates" && (
            <div>
              <h2>Candidate Management</h2>
              <button className={styles.primaryBtn}>Add Candidate</button>
              {/* TODO: Call Smart Contract addCandidate() */}
            </div>
          )}

          {activeSection === "voters" && (
            <div>
              <h2>Pending Voter Approval</h2>
              <div className={styles.listItem}>
                <p>Voter: 0x1234...abcd</p>
                <button className={styles.approveBtn}>Approve</button>
                {/* TODO: Call Spring Boot approve API */}
              </div>
            </div>
          )}

          {activeSection === "control" && (
            <div>
              <h2>Election Control</h2>
              <button className={styles.primaryBtn}>Start Election</button>
              <button className={styles.dangerBtn}>End Election</button>
              {/* TODO: Call Smart Contract startElection() */}
              {/* TODO: Call Smart Contract endElection() */}
            </div>
          )}
        </section>

      </div>
    </div>
  );
}

export default AdminDashboard;
