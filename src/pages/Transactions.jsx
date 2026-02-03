import "./Transactions.css";
import { useState } from "react";

export default function Transactions() {
  const [search, setSearch] = useState("");

  // 🔥 100 dummy transactions
  const transactions = Array.from({ length: 100 }, (_, i) => ({
    id: i + 1,
    title: i % 4 === 0 ? "Recharge" : i % 4 === 1 ? "Grocery" : i % 4 === 2 ? "Send" : "Cashback",
    amount: i % 4 === 3 ? 50 : -(100 + i * 5),
    date: `Jan ${27 - (i % 7)}, 2026`,
  }));

  const filtered = transactions.filter(t =>
    t.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="txn-page">
      <h2>Transaction History</h2>

      {/* 🔍 Top Bar */}
      <div className="txn-tools">
        <input
          placeholder="Search transactions"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <input type="date" />
        <button>⬇ Download</button>
      </div>

      {/* List */}
      <div className="txn-list">
        {filtered.map((t) => (
          <div key={t.id} className="txn-card">
            <div>
              <p className="txn-title">{t.title}</p>
              <span className="txn-date">{t.date}</span>
            </div>

            <div className={`txn-amount ${t.amount > 0 ? "credit" : "debit"}`}>
              {t.amount > 0 ? "+" : "-"}₹{Math.abs(t.amount)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
