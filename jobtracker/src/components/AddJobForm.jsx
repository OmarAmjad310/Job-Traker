// src/components/AddJobForm.jsx
import React, { useState } from "react";
import { collection, addDoc } from "firebase/firestore";
import { db } from "../firebase/firebaseConfig";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addJob } from "../store/jobSlice";
import { serverTimestamp } from "firebase/firestore";


const AddJobForm = () => {
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [form, setForm] = useState({ company: "", position: "", status: "applied" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!currentUser) return;

    setLoading(true);
    try {
      const docRef = await addDoc(collection(db, "jobApplications"), {
        ...form,
        userId: currentUser.uid,
        createdAt:  serverTimestamp(),
      });

      // ✅ Add to Redux (immediate UI update + persistence)
      dispatch(addJob({ id: docRef.id, ...form, userId: currentUser.uid, createdAt: new Date() }));

      setForm({ company: "", position: "", status: "applied" });
      navigate("/dashboard");
    } catch (err) {
      setError("Failed to save.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <h2>Add Job Application</h2>
      {error && <div style={styles.error}>{error}</div>}

      <input
        name="company"
        placeholder="Company"
        value={form.company}
        onChange={handleChange}
        required
        style={styles.input}
      />
      <input
        name="position"
        placeholder="Position"
        value={form.position}
        onChange={handleChange}
        required
        style={styles.input}
      />
      <select name="status" value={form.status} onChange={handleChange} style={styles.input}>
        <option value="applied">Applied</option>
        <option value="interview">Interview</option>
        <option value="hired">Hired</option>
        <option value="rejected">Rejected</option>
      </select>

      <button type="submit" disabled={loading} style={styles.button}>
        {loading ? "Saving..." : "Add Application"}
      </button>
    </form>
  );
};

const styles = {
  form: { margin: "20px 0", padding: "15px", border: "1px solid #ddd", borderRadius: "8px" },
  input: { display: "block", width: "100%", margin: "10px 0", padding: "8px" },
  error: { color: "red", fontSize: "14px" },
  button: { padding: "10px", backgroundColor: "#4CAF50", color: "white", border: "none", cursor: "pointer" },
};

export default AddJobForm;