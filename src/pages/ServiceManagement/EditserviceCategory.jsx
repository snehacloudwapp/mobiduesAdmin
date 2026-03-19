import React, { useState, useEffect } from "react";
import { useLocation, useParams } from "react-router-dom";
import PageBreadCrumb from "../../components/common/PageBreadCrumb";
import ComponentCard from "../../components/common/ComponentCard";
import Button from "../../components/ui/button/Button";

export default function EditserviceCategory() {
    const { id } = useParams();
    const location = useLocation(); // get passed state
    const [formData, setFormData] = useState({
        title: "",
        icon: null,
        preview: "",
    });

    useEffect(() => {
        if (location.state) {
            setFormData({
                title: location.state.title,
                icon: null,
                preview: location.state.icon, // show the actual image from table
            });
        }
    }, [location.state]);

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
        console.log("Updated Category Data:", formData);
        alert("Category updated (check console)");
    };

    return (
        <>
            <PageBreadCrumb pageTitle="Edit  Category" />

            <ComponentCard title="Category Details">
                <div className="grid grid-cols-12 gap-4 mb-5">
                    {/* Category Name */}
                    <div className="col-span-12 md:col-span-6">
                        <label className="block mb-1 font-medium">Edit Category</label>
                        <input
                            type="text"
                            placeholder="Enter Category Name"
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

                <div>
                    <Button onClick={handleSubmit}>Save </Button>
                </div>
            </ComponentCard>
        </>
    );
}
