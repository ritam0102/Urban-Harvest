import PropTypes from "prop-types";
import "../styles/ordertable.css";

const OrderTable = ({ orders, title = "Recent Orders", subtitle, limit }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case "Delivered":
        return "delivered";
      case "Pending":
        return "pending";
      case "Cancelled":
        return "cancelled";
      default:
        return "";
    }
  };

  const visibleOrders = typeof limit === "number" ? orders.slice(0, limit) : orders;

  return (
    <section className="order-table-container" aria-labelledby="orders-table-title">
      <div className="order-table-heading">
        <div>
          <h2 id="orders-table-title">{title}</h2>
          {subtitle && <p>{subtitle}</p>}
        </div>
        <span>{visibleOrders.length} shown</span>
      </div>

      {visibleOrders.length > 0 ? (
        <div className="table-scroll">
          <table className="order-table">
            <thead>
              <tr>
                <th>Order</th>
                <th>Customer</th>
                <th>Item</th>
                <th>Window</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {visibleOrders.map(order => (
                <tr key={order.id}>
                  <td className="order-id" data-label="Order">{order.id}</td>
                  <td data-label="Customer">
                    <strong>{order.customerName}</strong>
                    <span>{order.neighborhood}</span>
                  </td>
                  <td data-label="Item">
                    {order.item}
                    <span>{order.channel}</span>
                  </td>
                  <td data-label="Window">{order.deliveryWindow}</td>
                  <td className="amount" data-label="Amount">{order.amount}</td>
                  <td data-label="Status">
                    <span className={`status-badge ${getStatusColor(order.status)}`}>
                      {order.status}
                    </span>
                  </td>
                  <td data-label="Date">{order.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="empty-table-state">
          <p>No orders match the selected filter.</p>
        </div>
      )}
    </section>
  );
};

OrderTable.propTypes = {
  orders: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      customerName: PropTypes.string.isRequired,
      neighborhood: PropTypes.string.isRequired,
      item: PropTypes.string.isRequired,
      amount: PropTypes.string.isRequired,
      status: PropTypes.string.isRequired,
      date: PropTypes.string.isRequired,
      deliveryWindow: PropTypes.string.isRequired,
      channel: PropTypes.string.isRequired
    })
  ).isRequired,
  title: PropTypes.string,
  subtitle: PropTypes.string,
  limit: PropTypes.number
};

export default OrderTable;
