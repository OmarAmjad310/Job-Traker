// src/components/JobList.jsx
import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { db } from "../firebase/firebaseConfig";
import { deleteDoc, doc, updateDoc } from "firebase/firestore";
import { deleteJob, updateJob } from "../store/jobSlice";

const JobList = () => {
  const { list: jobs, filter } = useSelector((state) => state.jobs);
  const dispatch = useDispatch();

  const [editingJob, setEditingJob] = useState(null);
  const [form, setForm] = useState({ company: "", position: "", status: "" });
  const [loading, setLoading] = useState(false);

  const filteredJobs = jobs.filter((job) => {
    if (filter === "all") return true;
    return job.status === filter;
  });

  if (jobs.length === 0) {
    return <p>No job applications yet. Add one!</p>;
  }

  // 🔥 Handle Delete
  const handleDelete = async (job) => {
    if (window.confirm(`Delete ${job.company} - ${job.position}?`)) {
      try {
        await deleteDoc(doc(db, "jobApplications", job.id));
        dispatch(deleteJob(job.id)); // Remove from Redux
      } catch (err) {
        console.error("Error deleting job: ", err);
        alert("Failed to delete. Please try again.");
      }
    }
  };

  // ✏️ Open Edit Modal
  const openEditModal = (job) => {
    setEditingJob(job);
    setForm({
      company: job.company || "",
      position: job.position || "",
      status: job.status || "applied",
    });
  };

  // ✅ Save Edited Job
  const handleSaveEdit = async () => {
    if (!form.company.trim() || !form.position.trim()) {
      alert("Company and position are required.");
      return;
    }

    setLoading(true);
    try {
      const jobRef = doc(db, "jobApplications", editingJob.id);
      await updateDoc(jobRef, {
        company: form.company,
        position: form.position,
        status: form.status,
      });

      // Update Redux
      dispatch(
        updateJob({
          id: editingJob.id,
          company: form.company,
          position: form.position,
          status: form.status,
          userId: editingJob.userId,
          createdAt: editingJob.createdAt,
        })
      );

      setEditingJob(null); // Close modal
    } catch (err) {
      console.error("Error updating job: ", err);
      alert("Failed to update. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // ❌ Close Modal
  const closeEditModal = () => {
    setEditingJob(null);
    setLoading(false);
  };

  return (
    <div>
      <h3>My Applications ({filteredJobs.length})</h3>

      <table style={styles.table}>
        <thead>
          <tr>
            <th>Company</th>
            <th>Position</th>
            <th>Status</th>
            <th>Date</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredJobs.map((job) => (
            <tr key={job.id}>
              <td>{job.company}</td>
              <td>{job.position}</td>
              <td>
                <span style={styles.statusBadge(job.status)}>{job.status}</span>
              </td>
              <td>
                {job.createdAt?.toDate
                  ? job.createdAt.toDate().toLocaleDateString()
                  : "Invalid Date"}
              </td>
              <td>
                <button
                  style={styles.editBtn}
                  onClick={() => openEditModal(job)}
                >
                  Edit
                </button>
                <button
                  style={styles.deleteBtn}
                  onClick={() => handleDelete(job)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* ✏️ Edit Modal */}
      {editingJob && (
        <div style={styles.modalOverlay}>
          <div style={styles.modal}>
            <h3>Edit Application</h3>
            <input
              type="text"
              placeholder="Company"
              value={form.company}
              onChange={(e) =>
                setForm({ ...form, company: e.target.value })
              }
              style={styles.input}
            />
            <input
              type="text"
              placeholder="Position"
              value={form.position}
              onChange={(e) =>
                setForm({ ...form, position: e.target.value })
              }
              style={styles.input}
            />
            <select
              value={form.status}
              onChange={(e) => setForm({ ...form, status: e.target.value })}
              style={styles.input}
            >
              <option value="applied">Applied</option>
              <option value="interview">Interview</option>
              <option value="hired">Hired</option>
              <option value="rejected">Rejected</option>
            </select>
            <div style={styles.modalButtons}>
              <button
                style={styles.cancelBtn}
                onClick={closeEditModal}
                disabled={loading}
              >
                Cancel
              </button>
              <button
                style={styles.saveBtn}
                onClick={handleSaveEdit}
                disabled={loading}
              >
                {loading ? "Saving..." : "Save"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// ✅ Styles (updated with modal)
const styles = {
  table: {
    width: "100%",
    borderCollapse: "collapse",
    marginTop: "10px",
  },
  statusBadge: (status) => ({
    padding: "4px 8px",
    borderRadius: "12px",
    fontSize: "12px",
    color: "white",
    backgroundColor:
      status === "applied"
        ? "#4CAF50"
        : status === "interview"
        ? "#2196F3"
        : status === "hired"
        ? "#8BC34A"
        : "#F44336",
  }),
  editBtn: {
    marginRight: "8px",
    padding: "6px 12px",
    backgroundColor: "#FFC107",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
  },
  deleteBtn: {
    padding: "6px 12px",
    backgroundColor: "#F44336",
    color: "white",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
  },
  // ✅ Modal Styles
  modalOverlay: {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,0.5)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1000,
  },
  modal: {
    backgroundColor: "white",
    padding: "20px",
    borderRadius: "8px",
    width: "90%",
    maxWidth: "500px",
  },
  input: {
    width: "100%",
    padding: "10px",
    margin: "10px 0",
    border: "1px solid #ddd",
    borderRadius: "4px",
  },
  modalButtons: {
    display: "flex",
    gap: "10px",
    justifyContent: "flex-end",
    marginTop: "20px",
  },
  cancelBtn: {
    padding: "8px 16px",
    backgroundColor: "#6c757d",
    color: "white",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
  },
  saveBtn: {
    padding: "8px 16px",
    backgroundColor: "#4CAF50",
    color: "white",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
  },
};

export default JobList;