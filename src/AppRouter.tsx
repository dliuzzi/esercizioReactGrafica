import { Route, Routes } from "react-router-dom";
import ProductDetail from "./components/pages/ProductDetail";
import Home from "./components/pages/Home";
import Profile from "./components/pages/Profile";
import Merch from "./components/pages/Merch";
import Login from "./components/pages/Login";
import { useContext } from "react";
import { UserContext } from "./components/contexts/UserContext";
import PrivateRoute from "./components/routes/PrivateRoute";

export default function AppRouter() {
  const { user } = useContext(UserContext)

  return (
    <Routes>
      <Route path="/" element={<Home />}></Route>
      <Route path="/product/:id" element={<ProductDetail />}></Route>
      <Route path="/profile" element={
        <PrivateRoute user={user}>
          <Profile />
        </PrivateRoute>
      }></Route>
      <Route path="/merch" element={<Merch />}></Route>
      <Route path="/login" element={<Login />}></Route>
    </Routes>
  )
}