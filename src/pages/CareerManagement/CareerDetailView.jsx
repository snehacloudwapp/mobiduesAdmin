import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import { MdDownload } from "react-icons/md";

const groupData = [
  {
    sno: 1,
    applid: "APP-001",
    date: "2025-01-10",
    name: "Sneha Gupta",
    email: "sneha@gmail.com",
    mobile: "9876543210",
    profile: "Frontend Developer",
    experience: "2-4 Years",
    currentSalary: "6 LPA",
    expectedSalary: "8 LPA",
    select: true,
    resume: "resume.pdf",
  },
  {

    sno: 2,
    applid: "APP-002",
    date: "2025-01-10",
    name: "Ranu Gupta",
    email: "ranu@gmail.com",
    mobile: "9876543210",
    profile: "Frontend Developer",
    experience: "0-4 Years",
    currentSalary: "6 LPA",
    expectedSalary: "8 LPA",
    select: true,
    resume: "resume.pdf",
  },
];

export default function CareerPostView() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [group, setGroup] = useState(null); // null initially

  useEffect(() => {
    const selectedGroup = groupData.find((g) => Number(g.sno) === Number(id));

    if (!selectedGroup) {
      navigate("/career", { replace: true });
      return;
    }
    setGroup(selectedGroup);
  }, [id, navigate]);

  if (!group) return <div>Loading...</div>;



  return (
    <>
      <PageBreadcrumb pageTitle="View Detail" />

      <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
        {/* HEADER */}
        <div className="mb-10 flex items-center gap-5">

          <div>
            <h2 className="text-2xl font-semibold text-gray-900">{group.title}</h2>
            <p className="text-sm text-gray-500">{group.bio}</p>
          </div>
        </div>

        <Section title="Candidate Information">
          <Grid>
            <Item label="S.No" value={group.sno} />
            <Item label="Application ID" value={group.applid} />
            <Item label="Date" value={group.date} />
            <Item label="Name" value={group.name} />
            <Item label="Email" value={group.email} />
            <Item label="Mobile" value={group.mobile} />
            <Item label="Profile" value={group.profile} />

           
            <Item label="Experience" value={group.experience} />
            <Item label="Current Salary" value={group.currentSalary} />
            <Item label="Expected Salary" value={group.expectedSalary} />

            <Item label="Selected" value={group.select ? "Yes" : "No"} />

            <Item
              label="Resume"
              value={
                group.resume ? (
                  <a
                    href={group.resume}
                    download
                    className="inline-flex items-center gap-1 text-blue-600 hover:text-blue-800"
                  >
                    <MdDownload size={18} />
                    Download
                  </a>
                ) : "-"
              }
            />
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
  <div className="grid grid-cols-1 gap-4 lg:grid-cols-4 lg:gap-7 2xl:gap-x-32">{children}</div>
);

const Item = ({ label, value }) => (
  <div>
    <p className="mb-1 text-xs text-gray-500">{label}</p>
    <p className="text-sm font-medium text-gray-800">{value || "-"}</p>
  </div>
);
