import { useMemo, useState } from "react";
import { useSelector } from "react-redux";
import Header from "../components/Header";
import OrderTable from "../components/OrderTable";
import Sidebar from "../components/Sidebar";
import "../styles/orders.css";

const Orders = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [statusFilter, setStatusFilter] = useState("All");
  const orders = useSelector(state => state.orders.orders);

  const filteredOrders = useMemo(() => {
    if (statusFilter === "All") {
      return orders;
    }

    return orders.filter(order => order.status === statusFilter);
  }, [orders, statusFilter]);

  const counts = useMemo(() => {
    return orders.reduce(
      (totals, order) => {
        totals.All += 1;
        totals[order.status] = (totals[order.status] || 0) + 1;
        return totals;
      },
      { All: 0, Delivered: 0, Pending: 0, Cancelled: 0 }
    );
  }, [orders]);

  const filterOptions = ["All", "Pending", "Delivered", "Cancelled"];

  return (
    <div className="orders-page">
      <Sidebar isOpen={sidebarOpen} toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />

      <div className="main-content">
        <Header title="Orders" onMenuToggle={() => setSidebarOpen(!sidebarOpen)} />

        <main className="orders-content">
          <section className="orders-summary" aria-label="Order summary">
            <div>
              <p className="section-eyebrow">Fulfillment queue</p>
              <h2>Orders moving through today's routes</h2>
            </div>
            <div className="orders-summary-metrics">
              <div>
                <span>{counts.Pending}</span>
                <p>Need action</p>
              </div>
              <div>
                <span>{counts.Delivered}</span>
                <p>Delivered</p>
              </div>
              <div>
                <span>{orders.length}</span>
                <p>Total orders</p>
              </div>
            </div>
          </section>

          <div className="order-filter-bar" role="group" aria-label="Filter orders by status">
            {filterOptions.map(option => (
              <button
                key={option}
                className={`filter-btn ${statusFilter === option ? "active" : ""}`}
                onClick={() => setStatusFilter(option)}
                type="button"
              >
                {option} <span>{counts[option]}</span>
              </button>
            ))}
          </div>

          <OrderTable
            orders={filteredOrders}
            title="Order manifest"
            subtitle="Customer, delivery window, amount, and fulfillment status."
          />
        </main>
      </div>
    </div>
  );
};

export default Orders;
