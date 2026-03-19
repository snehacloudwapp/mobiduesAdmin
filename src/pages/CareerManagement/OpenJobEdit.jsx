import React, { useState, useEffect } from "react";
import { useLocation, useParams } from "react-router-dom";
import PageBreadCrumb from "../../components/common/PageBreadCrumb";
import ComponentCard from "../../components/common/ComponentCard";
import Button from "../../components/ui/button/Button";

export default function OpenJobEdit() {
    const { sno } = useParams();
    const location = useLocation(); // get passed state
    const [formData, setFormData] = useState(
        {
            openings: "",
            position: "",
            experience: "",
            postingDate: "",
            status: "",
        }

    );
    useEffect(() => {
        if (location.state) {
            setFormData({
                openings: location.state.openings,
                position: location.state.position,
                experience: location.state.experience,
                postingDate: location.state.postingDate,
                status: location.state.status,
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
            <PageBreadCrumb pageTitle="Edit" />

            <ComponentCard title=" Details">
                <div className="grid grid-cols-12 gap-4 mb-5">

                    <div className="col-span-12 md:col-span-6">
                        <label className="block mb-1 font-medium">No of Openings</label>
                        <input
                            type="number"
                            value={formData.openings}
                            onChange={(e) => handleChange("openings", e.target.value)}
                            className="w-full border border-gray-300 rounded px-3 py-2"
                        />

                    </div>

                    <div className="col-span-12 md:col-span-6">
                        <label className="block mb-1 font-medium">Position</label>
                        <input
                            type="text"
                            value={formData.position}
                            onChange={(e) => handleChange("position", e.target.value)}
                            className="w-full border border-gray-300 rounded px-3 py-2"
                        />
                    </div>
                    <div className="col-span-12 md:col-span-6">
                        <label className="block mb-1 font-medium">Experience</label>
                        <input
                            type="text"
                            value={formData.experience}
                            onChange={(e) => handleChange("experience", e.target.value)}
                            className="w-full border border-gray-300 rounded px-3 py-2"
                        />

                    </div>
                </div>

                <div>
                    <Button onClick={handleSubmit}>Save </Button>
                </div>
            </ComponentCard>
        </>
    );
}
