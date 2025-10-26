import React, { useState } from "react";

function LoanForm() {
    const [form, setForm] = useState({
        name: "",
        studentId: "",
        amount: "",
        reason: "",
    });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const res = await fetch("http://localhost:5000/api/loan", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(form),
        });
        const data = await res.json();
        alert(data.message);
    };

    return (
        <div style={{ maxWidth: "400px", margin: "50px auto", fontFamily: "Poppins" }}>
            <h2 style={{ textAlign: "center" }}>Request a Student Loan</h2>
            <form onSubmit={handleSubmit}>
                <input name="name" placeholder="Full Name" onChange={handleChange} required />
                <input name="studentId" placeholder="Student ID" onChange={handleChange} required />
                <input name="amount" placeholder="Loan Amount (KSh)" onChange={handleChange} required />
                <input name="reason" placeholder="Reason for Loan" onChange={handleChange} required />
                <button type="submit">Submit Request</button>
            </form>
        </div>
    );
}

export default LoanForm;
