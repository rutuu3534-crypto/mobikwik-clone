import "./Profile.css";

export default function Profile() {
  return (
    <div className="profile-page">
      <h3 className="section-title">Account</h3>
      <div className="option">👤 Edit Profile</div>
      <div className="option">🔑 Change Password</div>
      <div className="option">🔒 Privacy & Security</div>

      <h3 className="section-title">Payments</h3>
      <div className="option">🧾 Transactions</div>
      <div className="option">💳 Cards</div>

      <div className="option logout">🚪 Logout</div>
    </div>
  );
}
