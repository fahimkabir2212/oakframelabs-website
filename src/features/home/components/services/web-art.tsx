const orders = [
  { number: "#2041", status: "Shipped", total: "$320" },
  { number: "#2040", status: "Packing", total: "$148" },
  { number: "#2039", status: "Shipped", total: "$96" },
  { number: "#2038", status: "Shipped", total: "$210" },
];

export function WebArt() {
  return (
    <div className="tile-art art-web" aria-hidden="true">
      <div className="window">
        <div className="window-bar">
          <i />
          <i />
          <i />
        </div>
        <div className="window-body">
          <div className="window-side">
            <i />
            <i />
            <i />
            <i />
          </div>
          <div className="window-main">
            <strong>Orders</strong>
            {orders.map(({ number, status, total }) => (
              <div className="order" key={number}>
                <b>{number}</b>
                <span className={status === "Packing" ? "chip wait" : "chip"}>{status}</span>
                {total}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
