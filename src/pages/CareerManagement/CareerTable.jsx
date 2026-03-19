import React, { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import { Modal } from "../../components/ui/fullScreenModal/Modal";
import Input from "../../components/form/input/InputField";
import Label from "../../components/form/Label";
import Button from "../../components/ui/button/Button";
import { CiEdit } from "react-icons/ci";
import { IoIosEye } from "react-icons/io";
import { MdDeleteOutline, MdDownload } from "react-icons/md";
import { AiOutlinePlus, } from "react-icons/ai";


/* ---------------- DATA ---------------- */
export const initialGroups = [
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
    }

];


/* ---------------- ICONS ---------------- */
const icons = {
    sortAsc: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20" className="w-4 h-4 inline-block ml-1">
            <path d="M5 10l5-5 5 5H5z" />
        </svg>
    ),
    sortDesc: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20" className="w-4 h-4 inline-block ml-1">
            <path d="M5 10l5 5 5-5H5z" />
        </svg>
    ),
};

/* ---------------- COMPONENT ---------------- */
export default function CarrerTable() {
    const [data, setData] = useState(initialGroups);
    const [search, setSearch] = useState("");
    const [perPage, setPerPage] = useState(5);
    const [currentPage, setCurrentPage] = useState(1);
    const [sortConfig, setSortConfig] = useState({ key: null, direction: "asc" });
    const [deleteRow, setDeleteRow] = useState(null);

    const navigate = useNavigate();

    /* ---------------- FILTER ---------------- */
    const filteredData = useMemo(() => {
        return data.filter(
            (item) =>
                item.name.toLowerCase().includes(search.toLowerCase()) ||
                item.email.toString().includes(search)
        );
    }, [search, data]);

    /* ---------------- SORT ---------------- */
    const sortedData = useMemo(() => {
        if (!sortConfig.key) return filteredData;
        const sorted = [...filteredData].sort((a, b) => {
            const aVal = a[sortConfig.key] ?? "";
            const bVal = b[sortConfig.key] ?? "";
            if (typeof aVal === "string") return aVal.localeCompare(bVal);
            return aVal - bVal;
        });
        return sortConfig.direction === "asc" ? sorted : sorted.reverse();
    }, [filteredData, sortConfig]);

    const start = (currentPage - 1) * perPage;
    const paginatedData = sortedData.slice(start, start + perPage);
    const totalPages = Math.ceil(sortedData.length / perPage);

    const handleDelete = () => {
        setData((prev) => prev.filter((item) => item.sno !== deleteRow.sno));
        setDeleteRow(null);
    };

    const handleSort = (key) => {
        if (sortConfig.key === key) {
            setSortConfig({
                key,
                direction: sortConfig.direction === "asc" ? "desc" : "asc",
            });
        } else {
            setSortConfig({ key, direction: "asc" });
        }
    };
    // togel 
    // toggel handler 
    const toggleSelect = (sno) => {
        setData((prev) =>
            prev.map((item) =>
                item.sno === sno
                    ? { ...item, select: !item.select }
                    : item
            )
        );
    };
    return (
        <>
            <PageBreadcrumb pageTitle="Data Table" />

            <div className="rounded-2xl border border-gray-200 bg-white p-6">

                {/* Controls */}
                <div className="mb-4 flex items-center justify-between gap-3">
                    <select
                        value={perPage}
                        onChange={(e) => setPerPage(Number(e.target.value))}
                        className="rounded-lg border border-gray-200 px-3 py-2 text-sm"
                    >
                        <option value={5}>5 rows</option>
                        <option value={10}>10 rows</option>
                    </select>

                    <div className="flex items-center gap-3">
                        <Input
                            type="text"
                            placeholder="Search ..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="min-w-[260px] rounded-lg border border-gray-200 px-3 py-2 text-sm"
                        />

                    </div>
                </div>

                {/* Table */}
                <div className="relative overflow-x-auto rounded-xl border border-gray-200">
                    <table className="w-full text-sm">
                        <thead className="sticky top-0 z-10 bg-gray-50">
                            <tr>
                                {[
                                    { key: "sno", label: "S.No" },
                                    { key: "applid", label: "Application ID" },
                                    { key: "date", label: "Date" },
                                    { key: "name", label: "Name" },
                                    { key: "email", label: "Email" },
                                    { key: "mobile", label: "Mobile" },
                                    { key: "profile", label: "Profile" },
                                    { key: "select", label: "Select" },
                                    { key: "resume", label: "Resume" },
                                    { key: "actions", label: "Action" },
                                ].map((col) => (
                                    <th
                                        key={col.key}
                                        className="px-4 py-3 text-left font-semibold text-gray-600 cursor-pointer select-none"
                                        onClick={() => col.key !== "image" && col.key !== "actions" && handleSort(col.key)}
                                    >
                                        {col.label}
                                        {sortConfig.key === col.key && (
                                            <span>
                                                {sortConfig.direction === "asc" ? icons.sortAsc : icons.sortDesc}
                                            </span>
                                        )}
                                    </th>
                                ))}
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-gray-100">
                            {paginatedData.map((item, index) => (
                                <tr
                                    key={item.sno}
                                    className={`transition hover:bg-gray-50 ${index % 2 === 0 ? "bg-white" : "bg-gray-50/40"
                                        }`}
                                >
                                    <td className="px-4 py-4 font-medium text-gray-800">
                                        {item.sno}
                                    </td>

                                    <td className="px-4 py-4 text-gray-600">
                                        {item.applid}
                                    </td>

                                    <td className="px-4 py-4 text-gray-600">
                                        {item.date}
                                    </td>

                                    <td className="px-4 py-4 text-gray-800">
                                        {item.name}
                                    </td>

                                    <td className="px-4 py-4 text-gray-600">
                                        {item.email}
                                    </td>

                                    <td className="px-4 py-4 text-gray-600">
                                        {item.mobile}
                                    </td>

                                    <td className="px-4 py-4 text-gray-600">
                                        {item.profile}
                                    </td>

                                    <td className="px-4 py-4">
                                        <button
                                            onClick={() => toggleSelect(item.sno)}
                                            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-300
        ${item.select ? "bg-blue-600" : "bg-gray-300"}`}
                                        >
                                            <span
                                                className={`inline-block h-5 w-5 transform rounded-full bg-white transition-transform duration-300
            ${item.select ? "translate-x-5" : "translate-x-1"}`}
                                            />
                                        </button>
                                    </td>


                                    <td className="px-4 py-4 text-center">
                                        {item.resume ? (
                                            <a
                                                href={item.resume}
                                                download
                                                className="inline-flex items-center justify-center text-blue-600 hover:text-blue-800 transition"
                                                title="Download Resume"
                                            >
                                                <MdDownload size={20} />
                                            </a>
                                        ) : (
                                            <span className="text-gray-400 text-sm">—</span>
                                        )}
                                    </td>

                                    <td className="px-3 py-4 flex gap-2">
                                        <Button
                                            onClick={() => navigate(`/career/view/${item.sno}`)}
                                            size="sm"
                                            variant="view"
                                            startIcon={<IoIosEye size={20} />}
                                        />

                                        <Button
                                            onClick={() => setDeleteRow(item)}
                                            size="sm"
                                            variant="delete"
                                            startIcon={<MdDeleteOutline size={20} />}
                                        />
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                <div className="mt-6 flex items-center justify-end gap-2">
                    <button
                        disabled={currentPage === 1}
                        onClick={() => setCurrentPage((p) => p - 1)}
                        className="rounded-lg border px-3 py-1 text-sm disabled:opacity-50"
                    >
                        Prev
                    </button>
                    <span className="text-sm font-medium text-gray-600">
                        Page {currentPage} of {totalPages}
                    </span>
                    <button
                        disabled={currentPage === totalPages}
                        onClick={() => setCurrentPage((p) => p + 1)}
                        className="rounded-lg border px-3 py-1 text-sm disabled:opacity-50"
                    >
                        Next
                    </button>
                </div>
            </div>

            {/* Delete modal */}
            <Modal
                isOpen={!!deleteRow}
                onClose={() => setDeleteRow(null)}
                className="flex items-center justify-center max-w-[350px] m-4"
            >
                <div className="bg-gray-200 rounded-2xl shadow-xl w-full max-w-md p-6 animate-fadeIn">
                    <div className="flex flex-col items-center text-center">
                        <div className="bg-red-100 text-red-600 rounded-full p-4 mb-4">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-8 w-8"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                strokeWidth={2}
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </div>

                        <h3 className="text-xl font-semibold mb-2 text-gray-800">Delete this item?</h3>
                        <p className="text-gray-500 mb-6">
                            This action cannot be undone. Are you sure you want to delete{" "}
                            <span className="font-medium text-gray-700">{deleteRow?.name}</span>?
                        </p>

                        <div className="flex justify-center gap-4 w-full">
                            <button
                                onClick={handleDelete}
                                className="flex-1 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-semibold transition-colors"
                            >
                                Delete
                            </button>
                            <button
                                onClick={() => setDeleteRow(null)}
                                className="flex-1 border border-gray-300 hover:bg-gray-100 text-gray-700 px-4 py-2 rounded-lg font-semibold transition-colors"
                            >
                                Cancel
                            </button>
                        </div>
                    </div>
                </div>
            </Modal>
        </>
    );
}
