
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import { MdDownload } from "react-icons/md";
import { getSingleReview } from "../../api/services/Review";
import Image from "../../components/img";

export default function ReviewView() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [group, setGroup] = useState(null);

    useEffect(() => {
        // const selectedGroup = groupData.find((g) => Number(g.id) === Number(id));
        // if (!selectedGroup) {
        //     navigate("/home/reviewtable", { replace: true });
        //     return;
        // }
        // setGroup(selectedGroup);
        getsingleData();
    }, [id, navigate]);

    let getsingleData = async () => {
        try {
            const res = await getSingleReview(id);
            if (!res) {
                navigate("/home/reviewtable", { replace: true });
            }
            setGroup(res.data.data);
        } catch (error) {
            console.log("detail not found", error)
        }
    }
    if (!group) return <div>Loading...</div>;

    // Fields to render dynamically
    const fields = [
        { label: "id", key: "id" },
        { label: "Name", key: "name" },
        { label: "Rating", key: "star" },
        { label: "Designation", key: "designation" },
        { label: "Profile Image", key: "image", isImage: true }
    ];

    return (
        <>
            <PageBreadcrumb pageTitle="Review Detail" />

            <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
                <Section title=" Information">
                    <Grid>
                        {fields.map((field) => (
                            <Item
                                key={field.key}
                                label={field.label}
                                value={field.isImage ? (<Image src={group[field.key]} alt={group.name} className="w-16 h-16 rounded-full object-cover" />) :
                                    field.key === "star" ? (
                                        <span className="text-yellow-500"> {"★".repeat(group[field.key]) + "☆".repeat(5 - group[field.key])}</span>
                                    ) : (
                                        group[field.key])} />
                        ))}
                    </Grid>
                </Section>
            </div>
        </>
    );
}

/* ===================== REUSABLE UI ===================== */
const Section = ({ title, children }) => (
    <div className="mb-10">
        <h4 className="mb-6 text-lg font-semibold text-gray-800">{title}</h4>
        {children}
    </div>
);

const Grid = ({ children }) => (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 xl:grid-cols-3 2xl:gap-x-32">{children}</div>
);

const Item = ({ label, value }) => (
    <div>
        <p className="mb-1 text-xs text-gray-500">{label}</p>
        <p className="text-sm font-medium text-gray-800">{value || "-"}</p>
    </div>
);
