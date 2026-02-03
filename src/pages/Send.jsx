import Layout from "../components/Layout";
import "./Send.css";

export default function Send() {
  return (
    <Layout title="Send Money">
      <div className="send-page">

        <input className="send-input" placeholder="Enter amount" />

        <button className="send-btn-main">Pay Now</button>

        <div className="send-options">
          <h4>Pay using</h4>
          <div className="send-grid">
            <div>📱 UPI</div>
            <div>💳 Card</div>
            <div>🏦 NetBanking</div>
            <div>👛 Wallet</div>
          </div>
        </div>

      </div>
    </Layout>
  );
}
