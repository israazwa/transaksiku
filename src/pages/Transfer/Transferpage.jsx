import AdminLayout from "../../layouts/AdminLayout";
import TransferForm from "./components/TransferForm";
import TransactionList from "./components/TransactionList";
import { transaksiList } from "../../data/dummyData";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

export default function TransferPage() {
  const [transaksi, setTransaksi] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState("Semua");
  const navigate = useNavigate();

  useEffect(() => {
    setTimeout(() => {
      setTransaksi(transaksiList);
      setLoading(false);
    }, 1000);
  }, []);

  const addTransaksi = (newItem) => {
    setTransaksi((prev) => [newItem, ...prev]);
  };

  const handleLogout = () => {
    Swal.fire({
      title: "Yakin ingin logout?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Ya",
      cancelButtonText: "Batal",
    }).then((result) => {
      if (result.isConfirmed) {
        localStorage.removeItem("user");
        navigate("/");
      }
    });
  };

  const filteredTransaksi = transaksi
    .filter((item) => {
      if (filterStatus === "Semua") return true;
      return item.status === filterStatus;
    })
    .sort((a, b) => new Date(b.tanggal) - new Date(a.tanggal));

  return (
    <AdminLayout>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Halaman Transfer</h2>
        <button
          className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <TransferForm onTransfer={addTransaksi} />
        </div>

        <div>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Filter Status:
            </label>
            <select
              className="w-full p-2 border border-gray-300 rounded"
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
            >
              <option value="Semua">Semua</option>
              <option value="Berhasil">Berhasil</option>
              <option value="Gagal">Gagal</option>
              <option value="Pending">Pending</option>
            </select>
          </div>

          {loading ? (
            <p className="text-center text-gray-500 mt-4">Loading transaksi...</p>
          ) : (
            <TransactionList transaksi={filteredTransaksi} />
          )}
        </div>
      </div>
    </AdminLayout>
  );
}