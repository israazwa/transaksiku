import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Auth/Login";
import TransferPage from "./pages/Transfer/Transferpage";

function App() {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route
        path="/admin/transfer"
        element={user ? <TransferPage /> : <Navigate to="/" />}
      />
    </Routes>
  );
}

export default App;