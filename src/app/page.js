import React from "react";
import { FaPlus } from "react-icons/fa";

const Page = () => {
  return (
    <>
      <div className="container">
        {/* Header */}
        <div className="header">
          <h1>TODO List</h1>
          <button className="add-btn">Add</button>
        </div>

        {/* Icon Section */}
        <div className="icon-section">
          <FaPlus className="plus-icon" />
        </div>
      </div>
    </>
  );
};

export default Page;
