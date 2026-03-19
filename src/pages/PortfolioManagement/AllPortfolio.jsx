import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { CiEdit } from "react-icons/ci";
import { MdDeleteOutline } from "react-icons/md";
import Input from "../../components/form/input/InputField";
import Button from "../../components/ui/button/Button";
import { Modal } from "../../components/ui/fullScreenModal/Modal";
import PageBreadCrumb from "../../components/common/PageBreadCrumb";
import Select from "../../components/form/Select";

const AllPortfolio = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [deleteRow, setDeleteRow] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [perPage, setPerPage] = useState(5);
  const [currentPage, setCurrentPage] = useState(1);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: "asc" });

  const [data, setData] = useState([
    {
      id: 1,
      portfolioCategory: "website",
      image: "https://picsum.photos/400/250?random=1",
      portfolioDescription:
        "The way people interact with brands has changed dramatically.",
    },
    {
      id: 2,
      portfolioCategory: "mobileapp",
      image: "https://picsum.photos/400/250?random=2",
      portfolioDescription:
        "Mobile app design and development project.",
    },
    {
      id: 3,
      portfolioCategory: "website",
      image: "https://picsum.photos/400/250?random=3",
      portfolioDescription: "Another website portfolio project.",
    },
  ]);
  /* ---------------- FILTER LOGIC ---------------- */
  const filteredData = data.filter((row) => {
    const matchesSearch =
      !search ||
      row.portfolioDescription
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" ||
      row.portfolioCategory === selectedCategory;

    return matchesSearch && matchesCategory;
  });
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

  /* ---------------- CATEGORY LIST ---------------- */
  const categories = useMemo(
    () => ["All", ...new Set(data.map((d) => d.portfolioCategory))],
    [data]
  );

  /* ---------------- SELECT OPTIONS ---------------- */
  const categoryOptions = useMemo(
    () =>
      categories.map((cat) => ({
        label: cat,
        value: cat,
      })),
    [categories]
  );




  const handleDelete = () => {
    setData((prev) => prev.filter((d) => d.id !== deleteRow.id));
    setDeleteRow(null);
  };
  const handleSort = (key) => {
    setSortConfig((prev) => ({
      key,
      direction: prev.key === key && prev.direction === "asc" ? "desc" : "asc",
    }));
  };

  return (
    <div className="p-4">
      <PageBreadCrumb pageTitle="All Portfolio Data" />

      <div className="rounded-xl border border-gray-200 bg-white p-4">
        {/* Search + Filter + Add */}
        <div className="mb-4 flex items-center justify-between gap-4">
          <div className="max-w-[300px] w-full">
            <div className="flex gap-3">
              <select
                value={perPage}
                onChange={(e) => setPerPage(Number(e.target.value))}
                className="rounded-lg border border-gray-200 px-3 py-2 text-sm"
              >
                <option value={5}>5 rows</option>
                <option value={10}>10 rows</option>
              </select>
              <Input
                placeholder="Search..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>
          <div className="flex gap-3">

            {/* CATEGORY FILTER */}
            <Select
              options={categoryOptions}
              placeholder="Filter by Category"
              value={selectedCategory}
              onChange={setSelectedCategory}
              className="max-w-[200px]"
            />


            <Button
              variant="primary"
              onClick={() => navigate("/Portfoliomanagement/allPortfolio/add")}
            >
              Add
            </Button>
          </div>

        </div>

        {/* TABLE */}
        <table className="min-w-full text-sm border-t">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-left">S.No</th>
              <th className="px-4 py-3 text-left">Category</th>
              <th className="px-4 py-3 text-left">Title</th>
              <th className="px-4 py-3 text-left">Img</th>
              <th className="px-4 py-3 text-left">Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredData.map((row) => (
              <tr key={row.id} className="border-b border-gray-200">
                <td className="px-4 py-3">{row.id}</td>
                <td className="px-4 py-3">{row.portfolioCategory}</td>
                <td className="px-4 py-3 max-w-[300px]">
                  {row.portfolioDescription}
                </td>
                <td className="px-4 py-3">
                  <img
                    src={row.image}
                    className="h-20 w-20 object-cover"
                  />
                </td>
                <td className="px-4 py-3">
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="edit"
                      onClick={() =>
                        navigate(
                          `/Portfoliomanagement/allPortfolio/edit/${row.id}`
                        )
                      }
                      startIcon={<CiEdit size={20} />}
                    />

                    <Button
                      size="sm"
                      variant="delete"
                      onClick={() => setDeleteRow(row)}
                      startIcon={<MdDeleteOutline size={20} />}
                    />
                  </div>
                </td>
              </tr>
            ))}

            {filteredData.length === 0 && (
              <tr>
                <td
                  colSpan="5"
                  className="text-center py-6 text-gray-500"
                >
                  No data found
                </td>
              </tr>
            )}
          </tbody>
        </table>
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
      <Modal
        isOpen={!!deleteRow}
        onClose={() => setDeleteRow(null)}
        className="flex items-center justify-center max-w-[350px] m-4"
      >
        <div className="bg-gray-200 rounded-2xl shadow-xl w-full max-w-md p-6">
          <h3 className="text-lg font-semibold mb-4">
            Delete this item?
          </h3>
          <div className="flex gap-4">
            <button
              onClick={handleDelete}
              className="flex-1 bg-red-600 text-white py-2 rounded-lg"
            >
              Delete
            </button>
            <button
              onClick={() => setDeleteRow(null)}
              className="flex-1 border py-2 rounded-lg"
            >
              Cancel
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default AllPortfolio;
