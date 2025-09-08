// src/pages/Dashboard.jsx
import React, { useEffect } from "react";
import {  useDispatch } from "react-redux";
import { setJobs, setLoading, setError } from "../store/jobSlice";
import { useAuth } from "../context/AuthContext";
import { collection, query, where, onSnapshot } from "firebase/firestore";
import { db } from "../firebase/firebaseConfig";

import AddJobForm from "../components/AddJobForm";
import JobList from "../components/JobList";
import FilterBar from "../components/FilterBar";
import LogoutButton from "../components/LogoutButton"; 


const Dashboard = () => {
  const dispatch = useDispatch();
  const { currentUser } = useAuth();

  useEffect(() => {
    if (!currentUser) return;

    dispatch(setLoading(true));
    const q = query(collection(db, "jobApplications"), where("userId", "==", currentUser.uid));

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const jobs = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        dispatch(setJobs(jobs));
        dispatch(setLoading(false));
      },
      (error) => {
        dispatch(setError(error.message));
        dispatch(setLoading(false));
      }
    );

    return () => unsubscribe();
  }, [currentUser, dispatch]);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Job Application Dashboard</h1>

      <AddJobForm />
       <LogoutButton />
      <FilterBar />
      <JobList />
    </div>
  );
};

export default Dashboard;