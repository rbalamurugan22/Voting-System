import React, { useState } from "react";
import "./App.css";

export default function App() {
  const [votes, setVotes] = useState({ A: 0, B: 0, C: 0 });

  const castVote = (candidate) => {
    setVotes((prev) => ({ ...prev, [candidate]: prev[candidate] + 1 }));
  };

  const leadingCandidate = () => {
    const maxVotes = Math.max(...Object.values(votes));
    const leaders = Object.keys(votes).filter((c) => votes[c] === maxVotes);
    return leaders.length > 1 ? "Tie" : leaders[0];
  };

  return (
    <div className="app-container">
      <h1>Interactive Voting App</h1>

      <div className="candidates">
        {["A", "B", "C"].map((candidate) => (
          <div key={candidate} className="candidate-card">
            <h2>Candidate {candidate}</h2>
            <p>Total Votes: {votes[candidate]}</p>
            <button onClick={() => castVote(candidate)}>Vote</button>
          </div>
        ))}
      </div>

      <h3 className="leader">Leading Candidate: {leadingCandidate()}</h3>
    </div>
  );
}