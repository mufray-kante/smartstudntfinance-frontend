import React, { useEffect, useState } from "react";

function ViewLoans() {
    const [loans, setLoans] = useState([]);

    useEffect(() => {
        fetch("http://localhost:5000/api/loan")
            .then((res) => res.json())
            .then((data) => setLoans(data))
            .catch((err) => console.error(err));
    }, []);

    return (
        <div style={{ maxWidth: "800px", margin: "40px auto", fontFamily: "Poppins" }}>
            <h2 style={{ textAlign: "center", marginBottom: "20px" }}>📋 All Loan Requests</h2>

            {loans.length === 0 ? (
                <p style={{ textAlign: "center" }}>No loan requests yet.</p>
            ) : (
                <table
                    style={{
                        width: "100%",
                        borderCollapse: "collapse",
                        boxShadow: "0 0 10px rgba(0,0,0,0.1)"
                    }}
                >
                    <thead style={{ background: "#121212", color: "white" }}>
                        <tr>
                            <th>Name</th>
                            <th>Student ID</th>
                            <th>Amount (KSh)</th>
                            <th>Reason</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {loans.map((loan) => (
                            <tr key={loan.id} style={{ textAlign: "center", borderBottom: "1px solid #ccc" }}>
                                <td>{loan.name}</td>
                                <td>{loan.studentId}</td>
                                <td>{loan.amount}</td>
                                <td>{loan.reason}</td>
                                <td>{loan.status}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
}

export default ViewLoans;
