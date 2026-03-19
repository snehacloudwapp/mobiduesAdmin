import React, { useState } from "react";
import PageBreadCrumb from "../../components/common/PageBreadCrumb";
import ComponentCard from "../../components/common/ComponentCard";
import Button from "../../components/ui/button/Button";

export default function AddserviceCategory() {
  const [formData, setFormData] = useState({
    title: "",
    icon: null, // will hold the file
    preview: "", // for image preview
  });

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData((prev) => ({
        ...prev,
        icon: file,
        preview: URL.createObjectURL(file),
      }));
    }
  };

  const handleSubmit = () => {
    console.log("Category Data:", formData);
    alert("Category saved (check console)");
    // Here you can send formData to backend using FormData for file upload
  };

  return (
    <>
      <PageBreadCrumb pageTitle="Add  Category" />

      <ComponentCard title="Service Category">
        <div className="grid grid-cols-12 gap-4 mb-5">
          {/* Category Name */}
          <div className="col-span-12 md:col-span-6">
            <label className="block mb-1 font-medium">Add </label>
            <input
              type="text"
              placeholder="Enter Category"
              value={formData.title}
              onChange={(e) => handleChange("title", e.target.value)}
              className="w-full border border-gray-300 rounded px-3 py-2"
            />
          </div>

          {/* Icon Upload */}
          <div className="col-span-12 md:col-span-6">
            <label className="block mb-1 font-medium">Choose Icon</label>
            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="w-full border border-gray-300 rounded px-3 py-2"
            />

            {/* Preview */}
            {formData.preview && (
              <img
                src={formData.preview}
                alt="Preview"
                className="mt-2 w-20 h-20 object-cover rounded border"
              />
            )}
          </div>
        </div>

        {/* Save Button */}
        <div>
          <Button onClick={handleSubmit}>Save</Button>
        </div>
      </ComponentCard>
    </>
  );
}
