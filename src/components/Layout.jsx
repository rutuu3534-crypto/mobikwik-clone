import Header from "./Header";
import BottomNav from "./BottomNav";
import { Outlet } from "react-router-dom";

export default function Layout() {
  

  return (
    <div className="layout">
      <Header />

      {/* 👇 yahi se pages render hote hai */}
      <main className="layout-content">
        <Outlet />
      </main>

      <BottomNav />
    </div>
  );
}
