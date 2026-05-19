import { useState } from "react";
import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import "../styles/settings.css";

const Settings = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [saved, setSaved] = useState(false);
  const [settings, setSettings] = useState({
    storeName: "Urban Harvest Market",
    serviceRadius: 18,
    orderCutoff: "16:00",
    morningWindow: true,
    eveningWindow: true,
    lowStockAlerts: true,
    deliveryAlerts: true
  });

  const updateSetting = (key, value) => {
    setSaved(false);
    setSettings(current => ({ ...current, [key]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSaved(true);
  };

  return (
    <div className="settings-page">
      <Sidebar isOpen={sidebarOpen} toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />

      <div className="main-content">
        <Header title="Settings" onMenuToggle={() => setSidebarOpen(!sidebarOpen)} />

        <main className="settings-content">
          <section className="settings-intro">
            <p className="section-eyebrow">Store operations</p>
            <h2>Keep delivery rules and alerts aligned with the market day.</h2>
          </section>

          <form className="settings-grid" onSubmit={handleSubmit}>
            <section className="settings-panel" aria-labelledby="store-settings-title">
              <h3 id="store-settings-title">Store profile</h3>
              <label>
                Store name
                <input
                  type="text"
                  value={settings.storeName}
                  onChange={event => updateSetting("storeName", event.target.value)}
                />
              </label>
              <label>
                Service radius
                <div className="input-with-unit">
                  <input
                    type="number"
                    min="1"
                    max="50"
                    value={settings.serviceRadius}
                    onChange={event => updateSetting("serviceRadius", Number(event.target.value))}
                  />
                  <span>miles</span>
                </div>
              </label>
              <label>
                Same-day order cutoff
                <input
                  type="time"
                  value={settings.orderCutoff}
                  onChange={event => updateSetting("orderCutoff", event.target.value)}
                />
              </label>
            </section>

            <section className="settings-panel" aria-labelledby="delivery-settings-title">
              <h3 id="delivery-settings-title">Delivery windows</h3>
              <label className="toggle-row">
                <span>
                  Morning deliveries
                  <small>7:00 AM to 11:00 AM</small>
                </span>
                <input
                  type="checkbox"
                  checked={settings.morningWindow}
                  onChange={event => updateSetting("morningWindow", event.target.checked)}
                />
              </label>
              <label className="toggle-row">
                <span>
                  Evening deliveries
                  <small>4:00 PM to 8:00 PM</small>
                </span>
                <input
                  type="checkbox"
                  checked={settings.eveningWindow}
                  onChange={event => updateSetting("eveningWindow", event.target.checked)}
                />
              </label>
            </section>

            <section className="settings-panel" aria-labelledby="alert-settings-title">
              <h3 id="alert-settings-title">Notifications</h3>
              <label className="toggle-row">
                <span>
                  Low-stock alerts
                  <small>Warn when items fall below reorder point</small>
                </span>
                <input
                  type="checkbox"
                  checked={settings.lowStockAlerts}
                  onChange={event => updateSetting("lowStockAlerts", event.target.checked)}
                />
              </label>
              <label className="toggle-row">
                <span>
                  Delivery exceptions
                  <small>Notify admins when a route slips</small>
                </span>
                <input
                  type="checkbox"
                  checked={settings.deliveryAlerts}
                  onChange={event => updateSetting("deliveryAlerts", event.target.checked)}
                />
              </label>
            </section>

            <div className="settings-actions">
              {saved && <span role="status">Settings saved for this session.</span>}
              <button type="submit">Save settings</button>
            </div>
          </form>
        </main>
      </div>
    </div>
  );
};

export default Settings;
