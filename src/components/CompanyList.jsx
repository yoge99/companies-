import React from "react";

function CompanyList({ companies }) {
  return (
    <div className="company-list">
      {companies.map((c) => (
        <div className="card" key={c.id}>
          <h2>{c.name}</h2>
          <p><strong>Location:</strong> {c.location}</p>
          <p><strong>Industry:</strong> {c.industry}</p>
        </div>
      ))}
    </div>
  );
}

export default CompanyList;
