export default function AdminLayout({ children }) {
  return (
    <div className="min-h-screen bg-gray-500 py-8 px-2">
      <div className="max-w-7xl mx-auto bg-white p-6 rounded-lg shadow-md">
        {children}
      </div>
    </div>
  );
}