import Layout from "../components/Layout";
import "./Profile.css";

export default function Profile() {
  return (
    <Layout title="Profile">
      <div className="profile-page">

        {/* User Card */}
        <div className="profile-card">
          <div className="avatar">👤</div>
          <div>
            <h3>Ruturaj</h3>
            <p>ruturaraj@gmail.com</p>
            <span>+91 9XXXXXXXXX</span>
          </div>
        </div>

        {/* Options */}
        <div className="profile-section">
          <h4>Account</h4>
          <div className="profile-item">🏦 Bank Accounts</div>
          <div className="profile-item">💳 Cards & UPI</div>
          <div className="profile-item">🔐 Security</div>
        </div>

        <div className="profile-section">
          <h4>Settings</h4>
          <div className="profile-item">⚙️ App Settings</div>
          <div className="profile-item">🔔 Notifications</div>
          <div className="profile-item">🌗 Theme</div>
        </div>

        <div className="profile-section">
          <h4>Support</h4>
          <div className="profile-item">❓ Help Center</div>
          <div className="profile-item">📞 Contact Us</div>
          <div className="profile-item">📄 About</div>
        </div>

        {/* Logout */}
        <button className="logout-btn">Logout</button>
      </div>
    </Layout>
  );
}
