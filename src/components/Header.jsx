import "./Header.css";

export default function Header() {
  return (
    <div
      className="header"
      style={{
        backgroundImage:
          "url(/unified-payments-interface-upi-logo-260nw-2327361425.webp)",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="bharat-header">
        <h2 className="app-name">BharathPay</h2>
      </div>
    </div>
  );
}
