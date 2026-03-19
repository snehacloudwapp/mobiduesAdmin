import React, { useState } from "react";
import PageBreadCrumb from "../../components/common/PageBreadCrumb";
import ComponentCard from "../../components/common/ComponentCard";
import CKTextEditor from "../../components/editor/CKTextEditor";
import Button from "../../components/ui/button/Button";

export default function EditPortfolio() {
  const [formData, setFormData] = useState({
    title: "",
    category: "",
    description: "",
    image: "https://picsum.photos/400/250?random=1",
  });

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
      <PageBreadCrumb pageTitle="Add Portfolio" />

      <ComponentCard title="Portfolio Details">
        <div className="grid grid-cols-12 gap-4">

          {/* Portfolio Title */}
          <div className="mb-5 col-span-6">
            {/* Portfolio Category */}
            <div className="mb-5 col-span-6">
              <label className="block mb-1 font-medium">Select Portfolio Category</label>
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
            <label className="block mb-1 font-medium">Add Portfolio Title</label>
            <input
              type="text"
              placeholder="Enter Portfolio title"
              value={formData.title}
              onChange={(e) => handleChange("title", e.target.value)}
              className="w-full border border-gray-300 rounded px-3 py-2"
            />
          </div>



          {/* Website URL */}
          <div className="mb-5 col-span-6">
            <label className="block mb-1 font-medium">Website URL</label>
            <input
              type="text"
              placeholder="Enter Website URL"
              value={formData.websiteUrl}
              onChange={(e) => handleChange("websiteUrl", e.target.value)}
              className="w-full border border-gray-300 rounded px-3 py-2"
            />
          </div>

          {/* Android URL */}
          <div className="mb-5 col-span-6">
            <label className="block mb-1 font-medium">Android URL</label>
            <input
              type="text"
              placeholder="Enter Android URL"
              value={formData.androidUrl}
              onChange={(e) => handleChange("androidUrl", e.target.value)}
              className="w-full border border-gray-300 rounded px-3 py-2"
            />
          </div>

          {/* IOS URL */}
          <div className="mb-5 col-span-6">
            <label className="block mb-1 font-medium">IOS URL</label>
            <input
              type="text"
              placeholder="Enter IOS URL"
              value={formData.iosUrl}
              onChange={(e) => handleChange("iosUrl", e.target.value)}
              className="w-full border border-gray-300 rounded px-3 py-2"
            />
          </div>
          {/*Technologies*/}
          <div className="mb-5 col-span-6">
            <label className="block mb-1 font-medium">Technologies</label>
            <input
              type="text"
              placeholder="Enter Technologies"
              value={formData.iosUrl}
              onChange={(e) => handleChange("iosUrl", e.target.value)}
              className="w-full border border-gray-300 rounded px-3 py-2"
            />
          </div>

        </div>




        {/* Image Upload EditPortfolio */}
        <div className="mb-6">
          <label className="block mb-1 font-medium">Portfolio Image</label>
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

        {/*  Description */}
        <div className="mb-5">
          <label className="block mb-1 font-medium">Description</label>
          <textarea
            className="w-full rounded-lg border border-gray-300 p-3 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            rows={5}
            placeholder="Enter description"
            value={formData.description}
            onChange={(e) => handleChange("description", e.target.value)}
          />

        </div>

        {/* Save Button */}
        <div className="">
          <Button onClick={handleSubmit}>Save</Button>
        </div>
      </ComponentCard>
    </>
  );
}
