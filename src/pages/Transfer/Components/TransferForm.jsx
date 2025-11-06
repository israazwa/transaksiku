import { useState } from "react";
import toast from "react-hot-toast";
import Swal from "sweetalert2";

export default function TransferForm({ onTransfer }) {
  const [tujuan, setTujuan] = useState("");
  const [nominal, setNominal] = useState("");
  const [pesan, setPesan] = useState("");

  const handleSubmit = () => {
    const nominalInt = parseInt(nominal);

    if (!tujuan.trim() || isNaN(nominalInt) || nominalInt < 1000) {
      toast.error("Isi semua field dengan benar (minimal Rp 1000)");
      return;
    }

    Swal.fire({
      title: "Konfirmasi Transfer",
      html: `
        <div style="text-align:left">
          <p><strong>Rekening Tujuan:</strong> ${tujuan}</p>
          <p><strong>Nominal:</strong> Rp ${nominalInt.toLocaleString("id-ID")}</p>
          ${pesan ? `<p><strong>Pesan:</strong> ${pesan}</p>` : ""}
        </div>
      `,
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "Ya, Transfer",
      cancelButtonText: "Batal",
    }).then((result) => {
      if (result.isConfirmed) {
        const newTransaksi = {
          id: `TRX${Date.now()}`,
          tanggal: new Date().toISOString().split("T")[0],
          tujuan,
          nominal: nominalInt,
          catatan: pesan,
          status: "Berhasil",
        };

        onTransfer(newTransaksi);
        toast.success("Transfer berhasil!");
        setTujuan("");
        setNominal("");
        setPesan("");
      }
    });
  };

  return (
    <div className="mb-6">
      <label className="block mb-1 text-sm font-medium text-gray-700">
        Nomor Rekening Tujuan
      </label>
      <input
        type="text"
        className="w-full mb-3 p-2 border border-gray-300 rounded"
        value={tujuan}
        onChange={(e) => setTujuan(e.target.value)}
        placeholder="Contoh: 1234567890"
      />

      <label className="block mb-1 text-sm font-medium text-gray-700">
        Nominal (min Rp 1000)
      </label>
      <input
        type="number"
        className="w-full mb-3 p-2 border border-gray-300 rounded"
        value={nominal}
        onChange={(e) => setNominal(e.target.value)}
        placeholder="Masukkan nominal"
        min={1000}
      />

      <label className="block mb-1 text-sm font-medium text-gray-700">
        Pesan (opsional)
      </label>
      <textarea
        className="w-full mb-3 p-2 border border-gray-300 rounded"
        value={pesan}
        onChange={(e) => setPesan(e.target.value)}
        placeholder="Pesan untuk penerima"
      />

      <button
        className="w-full bg-green-500 text-white py-2 rounded hover:bg-green-600 transition"
        onClick={handleSubmit}
      >
        Transfer
      </button>
    </div>
  );
}