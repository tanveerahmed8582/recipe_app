import { Routes, Route, Navigate } from "react-router-dom";
import Mainpage from "./component/Mainpage";
import Mealinfo from "./component/Mealinfo";
import Login from "./component/Login";

function App() {
  const isLoggedIn = localStorage.getItem("isLoggedIn");

  return (
    <Routes>
      {/* agar login nahi hai to Login.jsx open hoga */}
      <Route
        path="/"
        element={isLoggedIn ? <Mainpage /> : <Navigate to="/login" />}
      />
      <Route path="/login" element={<Login />} />
      <Route path="/:mealid" element={<Mealinfo />} />
    </Routes>
  );
}

export default App;
