import React from "react";

function Tabs({ filter, setFilter }) {
  const tabs = ["All", "Active", "Completed"];

  return (
    <div className="tabs">
      {tabs.map((tab) => (
        <button
          key={tab}
          onClick={() => setFilter(tab)}
          className={filter === tab ? "active" : ""}
        >
          {tab}
        </button>
      ))}
    </div>
  );
}

export default Tabs;
