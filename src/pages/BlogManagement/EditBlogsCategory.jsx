import React, { useState } from "react";
import PageBreadCrumb from "../../components/common/PageBreadCrumb";
import ComponentCard from "../../components/common/ComponentCard";
import CKTextEditor from "../../components/editor/CKTextEditor";
import Button from "../../components/ui/button/Button";

export default function EditBlogsCategory() {
    const [formData, setFormData] = useState({

        category: "",

    });

    const handleChange = (field, value) => {
        setFormData((prev) => ({ ...prev, [field]: value }));
    };



    const handleSubmit = () => {
        console.log("Category Data:", formData);
        alert("Category saved (check console)");
    };

    return (
        <>
            <PageBreadCrumb pageTitle="Edit Category" />

            <ComponentCard title="Category Details">
                {/* Category Title */}
                <div className="mb-5">
                    <label className="block mb-1 font-medium">Edit Category</label>
                    <input
                        type="text"
                        placeholder="Enter Blog title"
                        value={formData.title}
                        onChange={(e) => handleChange("title", e.target.value)}
                        className="w-full border border-gray-300 rounded px-3 py-2"
                    />
                </div>







                {/* Save Button */}
                <div className="">
                    <Button onClick={handleSubmit}>Save Category</Button>
                </div>
            </ComponentCard>
        </>
    );
}
