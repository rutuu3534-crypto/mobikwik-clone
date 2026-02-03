import { useState } from "react";

export default function WalletCard() {
  const [showBalance, setShowBalance] = useState(false);

  return (
    <div className="wallet-card">
      <p className="wallet-title">Wallet Balance</p>

      <div
        className="wallet-balance"
        onClick={() => setShowBalance(!showBalance)}
      >
        {showBalance ? "₹ 2,450.00" : "••••••"}
        <span className="eye">
          {showBalance ? "🙈" : "👁️"}
        </span>
      </div>

      <button className="add-money-btn">
        + Add Money
      </button>
    </div>
  );
}
