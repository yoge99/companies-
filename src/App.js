import React, { useState, useEffect } from "react";
import CompanyList from "./components/CompanyList";
import Filters from "./components/Filter";
import companiesData from "./data/companies.json";
import "./App.css";

function App() {
  const [companies, setCompanies] = useState([]);
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");
  const [industry, setIndustry] = useState("");

  useEffect(() => {
    setCompanies(companiesData);
  }, []);

  const filtered = companies.filter((c) => {
    return (
      c.name.toLowerCase().includes(search.toLowerCase()) &&
      (location ? c.location === location : true) &&
      (industry ? c.industry === industry : true)
    );
  });

  return (
    <div className="container">
      <h1>Companies Directory</h1>

      <Filters
        search={search}
        setSearch={setSearch}
        location={location}
        setLocation={setLocation}
        industry={industry}
        setIndustry={setIndustry}
      />

      <CompanyList companies={filtered} />
    </div>
  );
}

export default App;
