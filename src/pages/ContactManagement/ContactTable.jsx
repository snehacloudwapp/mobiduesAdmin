import { useState, useMemo, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import { Modal } from "../../components/ui/fullScreenModal/Modal";
import Input from "../../components/form/input/InputField";
import { IoIosEye } from "react-icons/io";
import { MdDeleteOutline } from "react-icons/md";
import Button from "../../components/ui/button/Button";
import { getContact, deleteContactById } from "../../api/services/contact";
import Image from "../../components/img";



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
export default function ContactTable() {
    const [data, setData] = useState([]);
    const [search, setSearch] = useState("");
    const [perPage, setPerPage] = useState(5);
    const [currentPage, setCurrentPage] = useState(1);
    const [sortConfig, setSortConfig] = useState({ key: null, direction: "asc" });
    const [deleteRow, setDeleteRow] = useState(null);
    const [passwordRow, setPasswordRow] = useState(null);

    const navigate = useNavigate();
    /* ---------------- FILTER ---------------- */
    const filteredData = useMemo(() => {
        return data.filter(
            (item) =>
                item.name.toLowerCase().includes(search.toLowerCase()) ||
                item.email.toLowerCase().includes(search.toLowerCase()) ||
                item.mobile.includes(search)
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

    const fetchContact = async () => {
        try {
            let response = await getContact();
            setData(response)
        } catch (error) {
            console.log(error);

        }
    }

    const deleteContact = async (id) => {
        try {
            await deleteContactById(id);
            fetchContact();
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        fetchContact();
    }, [])
    return (
        <>
            <PageBreadcrumb pageTitle="Contact Data Table" />

            <div className="rounded-2xl border border-gray-200 bg-white p-6">
                <h3 className="mb-4 text-lg font-semibold">Users</h3>

                {/* Controls */}
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex gap-2">

                        <div className="relative inline-block w-40">
                            <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-gray-400">
                                <svg
                                    className="h-4 w-4"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M19 9l-7 7-7-7"
                                    />
                                </svg>
                            </div>

                            <select
                                value={perPage}
                                onChange={(e) => setPerPage(Number(e.target.value))}
                                className="w-full appearance-none rounded-lg border border-gray-300 bg-white px-4 py-2.5 pr-10 text-sm font-medium text-gray-700 shadow-sm transition-all duration-200 hover:border-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 focus:outline-none"
                            >
                                <option value={10}>10 rows</option>
                                <option value={8}>8 rows</option>
                                <option value={5}>5 rows</option>
                            </select>
                        </div>
                    </div>

                    <Input
                        className="h-10 rounded border px-3 min-w-[300px]"
                        placeholder="Search..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>

                {/* Table */}
                <div className="relative overflow-x-auto rounded-xl border border-gray-200">
                    <table className="w-full text-sm">
                        <thead className="sticky top-0 z-10 bg-gray-50">
                            <tr>
                                {[
                                    { key: "sno", label: "S.No" },

                                    { key: "name", label: "Name" },
                                    { key: "email", label: "Email" },
                                    { key: "mobile", label: "Mobile" },
                                    { key: "service", label: "Service" },
                                    { key: "budget", label: "Budget" },
                                    { key: "description", label: "Description" },
                                    { key: "image", label: "Image" },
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
                                    key={item.id}
                                    className={`transition hover:bg-gray-50 ${index % 2 === 0 ? "bg-white" : "bg-gray-50/40"
                                        }`}>
                                    <td className="px-4 py-4 font-medium text-gray-800">
                                        {item.id}
                                    </td>
                                    <td className="px-3 py-4 text-gray-800">
                                        {item.name}
                                    </td>
                                    <td className="px-3 py-4 text-gray-800">
                                        {item.email}
                                    </td>
                                    <td className="px-3 py-4 text-gray-800">
                                        {item.mobile}
                                    </td>
                                    <td className="px-3 py-4 text-gray-800">
                                        {item.service_category.name}
                                    </td>
                                    <td className="px-3 py-4 text-gray-800">
                                        {item.budget}
                                    </td>

                                    <td className="px-3 py-4 text-gray-600 max-w-[250px] truncate">
                                        {item.project_brief}
                                    </td>
                                    <td className="px-4 py-4">
                                        <Image
                                            src={item.image}
                                            alt={item.name}
                                            className="h-10 w-10 rounded-full object-cover"
                                        />
                                    </td>

                                    <td className="px-2 py-4 flex gap-1">
                                        <Button
                                            onClick={() => navigate(`/contact/view/${item.id}`)}
                                            size="sm"
                                            variant="view"
                                            startIcon={<IoIosEye size={20} />} />
                                        <Button
                                            onClick={() => deleteContact(item.id)}
                                            size="sm"
                                            variant="delete"
                                            startIcon={<MdDeleteOutline size={20} className="size-5" />} />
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

            {/* DELETE MODAL */}
            <Modal isOpen={!!deleteRow} onClose={() => setDeleteRow(null)} className="max-w-[350px] m-4">
                <div className="rounded-3xl bg-white p-6">
                    <h4 className="mb-4 text-lg font-semibold">Are you sure?</h4>
                    <div className="flex justify-end gap-3">
                        <button onClick={handleDelete} className="bg-red-600 text-white px-4 py-2 rounded">Delete</button>
                        <button onClick={() => setDeleteRow(null)} className="border px-4 py-2 rounded">Cancel</button>
                    </div>
                </div>
            </Modal>


        </>
    );
}
