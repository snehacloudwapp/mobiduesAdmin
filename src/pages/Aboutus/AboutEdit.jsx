import React, { useState } from "react";
import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import ComponentCard from "../../components/common/ComponentCard";
import CKTextEditor from "../../components/editor/CKTextEditor";
import Button from "../../components/ui/button/Button";

export default function AboutDashboardEdit() {
    // Default content
    const defaultData = {
        title: "Discover Who We Truly Are",
        description: `
      <p>Our focus on quality, creativity, and results enables us to build long-term partnerships and create meaningful digital experiences that drive growth and success.</p>
    `,
        client: "Client Name",
        initiatives: "Initiative Info",
        trophies: "Award Info",
        image: "https://picsum.photos/400/200",
        video: "https://www.w3schools.com/html/mov_bbb.mp4",
    };

    const [formData, setFormData] = useState(defaultData);

    const handleChange = (field, value) => {
        setFormData((prev) => ({ ...prev, [field]: value }));
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const url = URL.createObjectURL(file);
            setFormData((prev) => ({ ...prev, image: url }));
        }
    };

    const handleVideoChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const url = URL.createObjectURL(file);
            setFormData((prev) => ({ ...prev, video: url }));
        }
    };

    const handleSave = () => {
        console.log("Saved Data:", formData);
        alert("Data saved locally (check console).");
    };

    return (
        <>
            <PageBreadcrumb pageTitle="About Us Edit" />

            <ComponentCard title="Edit About Us">
                {/* Title */}
                <div className="mb-6">
                    <label className="block mb-1 font-medium">Title</label>
                    <input
                        type="text"
                        value={formData.title}
                        onChange={(e) => handleChange("title", e.target.value)}
                        className="w-full border border-gray-300 rounded px-3 py-2"
                    />
                </div>

                {/* CKEditor Description */}
                <div className="mb-6">
                    <label className="block mb-1 font-medium">Description</label>
                    <CKTextEditor
                        data={formData.description}
                        onChange={(data) => handleChange("description", data)}
                    />
                </div>

                {/* Client, Initiatives, Trophies */}
                <div className="mb-6 grid grid-cols-1 lg:grid-cols-2 gap-4">
                    <div>
                        <label className="block mb-1 font-medium">Client</label>
                        <input
                            type="text"
                            value={formData.client}
                            onChange={(e) => handleChange("client", e.target.value)}
                            className="w-full border border-gray-300 rounded px-3 py-2"
                        />
                    </div>
                    <div>
                        <label className="block mb-1 font-medium">Initiatives</label>
                        <input
                            type="text"
                            value={formData.initiatives}
                            onChange={(e) => handleChange("initiatives", e.target.value)}
                            className="w-full border border-gray-300 rounded px-3 py-2"
                        />
                    </div>
                    <div>
                        <label className="block mb-1 font-medium">Trophies</label>
                        <input
                            type="text"
                            value={formData.trophies}
                            onChange={(e) => handleChange("trophies", e.target.value)}
                            className="w-full border border-gray-300 rounded px-3 py-2"
                        />
                    </div>
                </div>
                {/* Image & Video (6-6 layout) */}
                <div className="mb-6 grid grid-cols-1 lg:grid-cols-2 gap-6">

                    {/* Image */}
                    <div>
                        <label className="block mb-1 font-medium">Image</label>
                        <input
                            type="file"
                            accept="image/*"
                            onChange={handleImageChange}
                            className="w-full border border-gray-300 rounded px-3 py-2"
                        />

                        {formData.image && (
                            <img
                                src={formData.image}
                                alt="Preview"
                                className="mt-2 w-32 h-24 object-cover rounded border"
                            />
                        )}
                    </div>

                    {/* Video */}
                    <div>
                        <label className="block mb-1 font-medium">Video</label>
                        <input
                            type="file"
                            accept="video/*"
                            onChange={handleVideoChange}
                            className="w-full border border-gray-300 rounded px-3 py-2"
                        />

                        {formData.video && (
                            <video
                                src={formData.video}
                                controls
                                className="mt-2 w-32 h-24 rounded border"
                            />
                        )}
                    </div>

                </div>



                {/* Save Button */}
                <div className="">
                    <Button onClick={handleSave}>Submit</Button>
                </div>
            </ComponentCard>


        </>
    );
}
