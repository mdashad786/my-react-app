import React, { useState } from "react";
import styles from "./VoterDashboard.module.css";

const VoterDashboard = () => {
  const [hasVoted, setHasVoted] = useState(false);
  const [txHash, setTxHash] = useState("");

  const candidates = [
    { id: 1, name: "John Doe", party: "Progressive Party" },
    { id: 2, name: "Jane Smith", party: "Unity Alliance" },
  ];

  const handleVote = (candidateId) => {
    // Later replace with MetaMask + Smart Contract call
    setHasVoted(true);
    setTxHash("0x8f9a...abc123");
  };

  return (
    <div className={styles.container}>
      
      {/* 🔵 Wallet & Status Header */}
      <div className={styles.header}>
        <div>
          <h2>🦊 Wallet: 0xA3F...92D</h2>
          <span className={styles.verified}>✅ Verified Voter</span>
        </div>
        <div className={styles.electionStatus}>
          🟢 Election Active
        </div>
      </div>

      {/* 🔷 Election Info */}
      <div className={styles.electionCard}>
        <h3>National Blockchain Election 2026</h3>
        <p>Start: 10 Feb 2026</p>
        <p>End: 15 Feb 2026</p>
        <p>Total Candidates: {candidates.length}</p>
      </div>

      {/* 🗳 Candidate Section */}
      <div className={styles.candidateGrid}>
        {candidates.map((candidate) => (
          <div key={candidate.id} className={styles.candidateCard}>
            <div className={styles.avatar}></div>
            <h4>{candidate.name}</h4>
            <p>{candidate.party}</p>

            <button
              disabled={hasVoted}
              className={hasVoted ? styles.votedBtn : styles.voteBtn}
              onClick={() => handleVote(candidate.id)}
            >
              {hasVoted ? "✅ Vote Casted" : "Cast Vote"}
            </button>
          </div>
        ))}
      </div>

      {/* 📊 Results Section */}
      <div className={styles.resultsCard}>
        <h3>Live Results</h3>
        <p>Results will update in real-time from blockchain</p>
      </div>

      {/* 🔗 Transaction Info */}
      {txHash && (
        <div className={styles.txCard}>
          <h4>Transaction Details</h4>
          <p>Hash: {txHash}</p>
        </div>
      )}
    </div>
  );
};

export default VoterDashboard;
