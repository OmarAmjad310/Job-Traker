// src/pages/Profile.jsx
import React, { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../firebase/firebaseConfig";
import { logoutUser } from "../firebase/auth";
import { useNavigate } from "react-router-dom";

const Profile = () => {
  const { currentUser } = useAuth();
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUserData = async () => {
      if (currentUser) {
        const userDoc = doc(db, "users", currentUser.uid);
        const snap = await getDoc(userDoc);
        if (snap.exists()) {
          setUserData(snap.data());
        } else {
          setUserData({ email: currentUser.email, role: "not found" });
        }
      }
      setLoading(false);
    };

    fetchUserData();
  }, [currentUser]);

  const handleLogout = async () => {
    await logoutUser();
    navigate("/login");
  };

  if (loading) return <p>Loading profile...</p>;

  return (
    <div style={styles.container}>
      <h1>User Profile</h1>
      <div style={styles.card}>
        <p><strong>Email:</strong> {userData.email}</p>
        <p><strong>Role:</strong> <span style={styles.role(userData.role)}>{userData.role}</span></p>
        <p><strong>User ID:</strong> {userData.uid}</p>
        <p><strong>Member Since:</strong> {userData.createdAt?.toDate().toLocaleDateString()}</p>
      </div>

      <button onClick={handleLogout} style={styles.logoutBtn}>
        Logout
      </button>
    </div>
  );
};

const styles = {
  container: {
    padding: "20px",
    fontFamily: "Arial, sans-serif",
  },
  card: {
    backgroundColor: "#f9f9f9",
    padding: "20px",
    borderRadius: "8px",
    border: "1px solid #ddd",
    marginBottom: "20px",
  },
  role: (role) => ({
    color: role === "admin" ? "green" : "blue",
    fontWeight: "bold",
  }),
  logoutBtn: {
    backgroundColor: "#d32f2f",
    color: "white",
    border: "none",
    padding: "10px 20px",
    fontSize: "16px",
    borderRadius: "4px",
    cursor: "pointer",
  },
};

export default Profile;