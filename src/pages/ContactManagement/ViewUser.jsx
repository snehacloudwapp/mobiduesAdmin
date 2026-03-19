import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import { getContactById } from "../../api/services/contact";
import Image from "../../components/img";



export default function ViewContactUser() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [user, setUser] = useState(null);


    const getContactBYId = async (id) => {
        try {
            let res = await getContactById(id);

            setUser(res)
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        const selectedUser = getContactBYId(id);

        if (selectedUser) {
            setUser(selectedUser);
        } else {
            navigate("/contact");
        }
    }, [id, navigate]);

    if (!user) return <div>Loading...</div>;

    return (
        <>
            <PageBreadcrumb pageTitle="View User" />

            <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
                {/* HEADER */}
                <div className="mb-10 flex items-center gap-5">
                    <Image
                        src={user.image}
                        alt={user.name}
                        className="h-40 w-40 rounded-full object-cover border"
                    />
                    <div>
                        <h2 className="text-2xl font-semibold text-gray-900">
                            {user.name}
                        </h2>
                        <p className="text-sm text-gray-500">{user.email}</p>
                    </div>
                </div>

                {/* PERSONAL INFO */}
                <Section title="Personal Information">
                    <Grid>
                        <Item label="S.No" value={user.id} />

                        <Item label="Name" value={user.name} />
                        <Item label="Email" value={user.email} />
                        <Item label="Mobile" value={user.mobile} />
                        <Item label="Service" value={user?.service_category?.name} />
                        <Item label="Budget" value={user.budget} />
                    </Grid>
                </Section>




            </div>
        </>
    );
}

/* ===================== REUSABLE UI ===================== */

const Section = ({ title, children }) => (
    <div className="mb-10">
        <h4 className="mb-6 text-lg font-semibold text-gray-800">
            {title}
        </h4>
        {children}
    </div>
);

const Grid = ({ children }) => (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-4 lg:gap-7 2xl:gap-x-32">
        {children}
    </div>
);

const Item = ({ label, value }) => (
    <div>
        <p className="mb-1 text-xs text-gray-500">{label}</p>
        <p className="text-sm font-medium text-gray-800">
            {value || "-"}
        </p>
    </div>
);


