import "./SendUPI.css";

export default function SendUPI() {
  return (
    <div className="upi-page">
      <h2>Send Money</h2>

      <div className="upi-card">
        <input type="text" placeholder="Enter UPI ID or Mobile" />
        <input type="number" placeholder="Amount ₹" />
        <button>Pay Now</button>
      </div>

      <div className="upi-apps">
        <p>Pay using</p>
        <div className="apps">
          <div>📱 GPay</div>
          <div>💜 PhonePe</div>
          <div>🟢 Paytm</div>
          <div>🏦 Bank</div>
        </div>
      </div>
    </div>
  );
}
