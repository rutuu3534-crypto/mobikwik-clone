import { NavLink, Link } from "react-router-dom";

export default function BottomNav() {
  return (
    <div className="bottom-nav">
      <NavLink to="/" end>🏠 Home</NavLink>

      <Link to="/send" className="send-btn">
        <span>📤</span>
        <p>Send</p>
      </Link>

      <NavLink to="/transactions">📄 Txn</NavLink>
      <NavLink to="/profile">👤 Profile</NavLink>
    </div>
  );
}
