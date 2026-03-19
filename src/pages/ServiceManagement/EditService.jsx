import React, { useState } from "react";
import PageBreadCrumb from "../../components/common/PageBreadCrumb";
import ComponentCard from "../../components/common/ComponentCard";
import CKTextEditor from "../../components/editor/CKTextEditor";
import Button from "../../components/ui/button/Button";

export default function EditService() {
  const [formData, setFormData] = useState(
    {
      sno: 1,
      category: 425,
      shortDescription: "Tag line",
      description: "This service is designed to demonstrate how service-related information is displayed in the system. It provides a clear overview, key features, and usability details to help users evaluate the service effectively.",
      primaryImg: "https://picsum.photos/100"
    },
    {
      sno: 2,
      category: 426,
      shortDescription: "Tag line",
      description: "Test tagger is a sample service description used for demo purposes. This service helps users understand how content will appear in the services listing. It includes details about functionality, usage, and basic benefits for better clarity.",
      primaryImg: "https://picsum.photos/100"
    }
  );

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const previewUrl = URL.createObjectURL(file);
      setFormData((prev) => ({
        ...prev,
        image: previewUrl,
      }));
    }
  };

  const handleSubmit = () => {
    console.log("Category Data:", formData);
    alert("Category saved (check console)");
  };

  return (
    <>
      <PageBreadCrumb pageTitle="Edit Service" />

      <ComponentCard title="Service Details">
        <div className="flex gap-4">
          {/* Category Dropdown */}
          <div className="mb-5 w-1/2">
            <label className="block mb-1 font-medium">Select  Category</label>
            <select
              value={formData.category}
              onChange={(e) => handleChange("category", e.target.value)}
              className="w-full border border-gray-300 rounded px-3 py-2"
            >
              <option value="">Select Category</option>
              <option value="technology">Technology</option>
              <option value="design">Design</option>
              <option value="marketing">Marketing</option>
              <option value="business">Business</option>
            </select>
          </div>

          {/* Short Description */}
          <div className="mb-5 w-1/2">
            <label className="block mb-1 font-medium">Short Description</label>
            <input
              type="text"
              placeholder="Enter Short Description"
              value={formData.shortDescription}
              onChange={(e) => handleChange("shortDescription", e.target.value)}
              className="w-full border border-gray-300 rounded px-3 py-2"
            />
          </div>
        </div>



        {/* Image Upload */}
        <div className="mb-6">
          <label className="block mb-1 font-medium">Service Image</label>
          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="w-full border border-gray-300 rounded px-3 py-2"
          />

          {/* Image Preview */}
          {formData.image && (
            <img
              src={formData.image}
              alt="Preview"
              className="mt-3 w-40 h-28 object-cover rounded border"
            />
          )}
        </div>

        {/* CKEditor Description */}
        <div className="mb-5">
          <label className="block mb-1 font-medium">Description</label>
          <CKTextEditor
            data={formData.description}
            onChange={(data) => handleChange("description", data)}
          />
        </div>

        {/* Save Button */}
        <div className="">
          <Button onClick={handleSubmit}>Save </Button>
        </div>
      </ComponentCard>
    </>
  );
}
