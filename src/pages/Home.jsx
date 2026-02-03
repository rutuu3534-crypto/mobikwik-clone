import WalletCard from "../components/WalletCard";

export default function Home() {
  return (
    <div className="page">
      <div className="content">
        <WalletCard />

        {/* Quick Actions */}
        <div className="quick-actions">
          <div className="action"><span>💸</span><p>Pay</p></div>
          <div className="action"><span>📤</span><p>Send</p></div>
          <div className="action"><span>📱</span><p>Recharge</p></div>
        </div>

        {/* Services */}
        <div className="services">
          <div>📱<span>Mobile</span></div>
          <div>💡<span>Electricity</span></div>
          <div>📺<span>DTH</span></div>
          <div>🏦<span>Bank</span></div>
        </div>

        <div className="ad-box">
          🔥 Offers & Rewards will appear here
        </div>
        <div className="ad-banner">
  <img
    src="https://images.unsplash.com/photo-1542291026-7eec264c27ff"
    alt="Shoes Offer"
  />
</div>

      </div>
    </div>
  );
}
