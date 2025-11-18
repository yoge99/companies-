import React from "react";

function Filters({ search, setSearch, location, setLocation, industry, setIndustry }) {
  return (
    <div className="filters">
      <input
        type="text"
        placeholder="Search company..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <select value={location} onChange={(e) => setLocation(e.target.value)}>
        <option value="">All Locations</option>
        <option value="Hyderabad">Hyderabad</option>
        <option value="Bangalore">Bangalore</option>
        <option value="Chennai">Chennai</option>
        <option value="Mumbai">Mumbai</option>
      </select>

      <select value={industry} onChange={(e) => setIndustry(e.target.value)}>
        <option value="">All Industries</option>
        <option value="Software">Software</option>
        <option value="Manufacturing">Manufacturing</option>
        <option value="IT Services">IT Services</option>
        <option value="Data Analytics">Data Analytics</option>
      </select>
    </div>
  );
}

export default Filters;
