import { useEffect, useState } from "react";
import axios from "axios";

function Result() {
  const [results, setResults] = useState([]);
  const [winner, setWinner] = useState([]);
  const [votes, setVotes] = useState("");
  const [msg, setMsg] = useState("");

  useEffect(() => {
    const fetchResults = async () => {
      const res = await axios.get("http://localhost:5000/result");

      if (res.data.st) {
        setResults(res.data.results);
        setWinner(res.data.winners);
        setVotes(res.data.votes);
      } else {
        setMsg(res.data.msg);
      }
    };

    fetchResults();
  }, []);

  return (
    <div className="container mt-5">
      <h2>🗳️ Voting Results</h2>

      {msg && <div className="alert alert-danger">{msg}</div>}

      <table className="table table-bordered mt-3">
        <thead>
          <tr>
            <th>Party</th>
            <th>Total Votes</th>
          </tr>
        </thead>
        <tbody>
          {results.map((r, i) => (
            <tr key={i}>
              <td>{r.partyName}</td>
              <td>{r.total_votes}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {winner && (
        <div className="alert alert-success mt-4">
          🏆{" "}
          {Array.isArray(winner) && winner.length > 1 ? (
            <>
              <strong>{winner.join(", ")}</strong> won (tie) with{" "}
              <strong>{votes}</strong> votes each!
            </>
          ) : (
            <>
              <strong>{winner}</strong> won with <strong>{votes}</strong> votes!
            </>
          )}
        </div>
      )}
    </div>
  );
}

export default Result;
