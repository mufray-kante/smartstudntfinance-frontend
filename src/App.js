import React, { useState } from "react";
import LoanForm from "./LoanForm";
import ViewLoans from "./ViewLoans";

function App() {
  const [page, setPage] = useState("form");

  return (
    <div style={{ textAlign: "center" }}>
      <h1>Smart Student Financial Platform 💰</h1>
      <button onClick={() => setPage("form")}>Submit Loan</button>
      <button onClick={() => setPage("view")}>View Loans</button>
      {page === "form" ? <LoanForm /> : <ViewLoans />}
    </div>
  );
}

export default App;
