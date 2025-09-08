// src/components/FilterBar.jsx
import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { setFilter } from "../store/jobSlice";

const FilterBar = () => {
  const filter = useSelector(state => state.jobs.filter);
  const dispatch = useDispatch();

  return (
    <div style={{ marginBottom: "20px" }}>
      <label>Filter by Status: </label>
      <select
        value={filter}
        onChange={(e) => dispatch(setFilter(e.target.value))}
        style={{ padding: "8px", fontSize: "16px" }}
      >
        <option value="all">All</option>
        <option value="applied">Applied</option>
        <option value="interview">Interview</option>
        <option value="hired">Hired</option>
        <option value="rejected">Rejected</option>
      </select>
    </div>
  );
};

export default FilterBar;