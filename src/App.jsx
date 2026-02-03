import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";

import Home from "./pages/Home";
import SendUPI from "./pages/SendUPI";
import Recharge from "./pages/Recharge";
import Transactions from "./pages/Transactions";
import Profile from "./pages/Profile";

import "./styles/theme.css";
import "./styles/layout.css";
import "./styles/components.css";
import "./styles/responsive.css";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/send" element={<SendUPI />} />
        <Route path="/recharge" element={<Recharge />} />
        <Route path="/transactions" element={<Transactions />} />
        <Route path="/profile" element={<Profile />} />
      </Route>
    </Routes>
  );
}
