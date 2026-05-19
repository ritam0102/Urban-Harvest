import { useMemo, useState } from "react";
import { useSelector } from "react-redux";
import Header from "../components/Header";
import OrderTable from "../components/OrderTable";
import Sidebar from "../components/Sidebar";
import StatCard from "../components/StatCard";
import { stats } from "../data/mockData";
import "../styles/dashboard.css";

const Dashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const orders = useSelector(state => state.orders.orders);
  const products = useSelector(state => state.products.products);

  const pendingOrders = orders.filter(order => order.status === "Pending");
  const lowStockProducts = useMemo(
    () => products.filter(product => product.stockLevel <= product.reorderPoint).slice(0, 4),
    [products]
  );

  return (
    <div className="dashboard">
      <Sidebar isOpen={sidebarOpen} toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />

      <div className="main-content">
        <Header title="Dashboard" onMenuToggle={() => setSidebarOpen(!sidebarOpen)} />

        <main className="dashboard-content">
          <section className="dashboard-overview">
            <div>
              <p className="section-eyebrow">Morning standup</p>
              <h2>Today's harvest, inventory, and delivery flow at a glance.</h2>
            </div>
            <div className="overview-pill">
              <span>{pendingOrders.length}</span>
              <p>orders still need packing</p>
            </div>
          </section>

          <section className="stats-grid" aria-label="Key metrics">
            <StatCard icon="ORD" label="Total Orders" value={stats.totalOrders} meta={`${orders.length} in current manifest`} tone="green" />
            <StatCard icon="REV" label="Revenue" value={stats.revenue} meta="month to date" tone="blue" />
            <StatCard icon="CUS" label="Active Customers" value={stats.activeUsers} meta="subscriptions and web accounts" tone="amber" />
            <StatCard icon="DEL" label="Open Deliveries" value={pendingOrders.length} meta="scheduled for today" tone="red" />
          </section>

          <section className="operations-grid" aria-label="Operations snapshot">
            <article className="ops-panel">
              <div className="panel-heading">
                <p className="section-eyebrow">Packing queue</p>
                <h3>Next delivery windows</h3>
              </div>
              <div className="route-list">
                {pendingOrders.slice(0, 3).map(order => (
                  <div key={order.id} className="route-item">
                    <div>
                      <strong>{order.deliveryWindow}</strong>
                      <p>{order.customerName} - {order.neighborhood}</p>
                    </div>
                    <span>{order.id}</span>
                  </div>
                ))}
              </div>
            </article>

            <article className="ops-panel">
              <div className="panel-heading">
                <p className="section-eyebrow">Inventory watch</p>
                <h3>Items at or below reorder point</h3>
              </div>
              <div className="inventory-watch-list">
                {lowStockProducts.map(product => (
                  <div key={product.id} className="inventory-watch-item">
                    <span>{product.name}</span>
                    <strong>{product.stockLevel} left</strong>
                  </div>
                ))}
              </div>
            </article>
          </section>

          <OrderTable
            orders={orders}
            limit={6}
            title="Recent orders"
            subtitle="Latest activity across web, wholesale, and subscription channels."
          />
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
