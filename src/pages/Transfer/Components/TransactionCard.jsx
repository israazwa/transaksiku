export default function TransactionCard({ data }) {
  return (
    <div className="bg-gray-50 border border-gray-200 p-4 rounded-lg shadow-sm">
      <p className="text-sm text-gray-600"><strong>Tanggal:</strong> {data.tanggal}</p>
      <p className="text-sm text-gray-600"><strong>Tujuan:</strong> {data.tujuan}</p>
      <p className="text-sm text-gray-600"><strong>Nominal:</strong> Rp {data.nominal.toLocaleString()}</p>
      {data.catatan && (
        <p className="text-sm text-gray-600"><strong>Pesan:</strong> {data.catatan}</p>
      )}
    </div>
  );
}