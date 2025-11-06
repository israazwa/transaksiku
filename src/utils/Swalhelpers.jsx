import Swal from "sweetalert2";

// Konfirmasi logout
export const confirmLogout = () => {
  return Swal.fire({
    title: "Yakin ingin logout?",
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Ya",
    cancelButtonText: "Batal",
  });
};

// Konfirmasi hapus semua transaksi (opsional)
export const confirmDeleteAll = () => {
  return Swal.fire({
    title: "Hapus semua transaksi?",
    text: "Tindakan ini tidak bisa dibatalkan.",
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Hapus",
    cancelButtonText: "Batal",
  });
};