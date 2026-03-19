import React, { useState } from "react";
import PageBreadCrumb from "../../components/common/PageBreadCrumb";
import ComponentCard from "../../components/common/ComponentCard";
import Button from "../../components/ui/button/Button";

export default function AddOpenjob() {
  const [formData, setFormData] = useState({
    openings: "",
    position: "",
    experience: "",
  });

  const handleChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = () => {
    console.log("Open Job Data:", formData);
    alert("Job saved (check console)");
  };

  return (
    <>
      <PageBreadCrumb pageTitle="Add Open Job" />

      <ComponentCard title="Open Job Details">
        <div className="flex gap-4">

          {/* No of Openings */}
          <div className="mb-5 w-1/3">
            <label className="block mb-1 font-medium">No of Openings</label>
            <input
              type="number"
              placeholder="Enter openings"
              value={formData.openings}
              onChange={(e) => handleChange("openings", e.target.value)}
              className="w-full border border-gray-300 rounded px-3 py-2"
            />
          </div>

          {/* Position */}
          <div className="mb-5 w-1/3">
            <label className="block mb-1 font-medium">Position</label>
            <input
              type="text"
              placeholder="Enter position"
              value={formData.position}
              onChange={(e) => handleChange("position", e.target.value)}
              className="w-full border border-gray-300 rounded px-3 py-2"
            />
          </div>

          {/* Experience */}
          <div className="mb-5 w-1/3">
            <label className="block mb-1 font-medium">Experience</label>
            <input
              type="text"
              placeholder="e.g. 2-4 Years"
              value={formData.experience}
              onChange={(e) => handleChange("experience", e.target.value)}
              className="w-full border border-gray-300 rounded px-3 py-2"
            />
          </div>
        </div>

        <Button onClick={handleSubmit}>Save</Button>
      </ComponentCard>
    </>
  );
}
