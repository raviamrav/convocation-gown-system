import { Link } from "react-router-dom";

function AdminDashboardPage() {
  return (
    <div className="admin-dashboard">
      <header className="admin-dashboard__intro">
        <span className="site-eyebrow">Administration</span>
        <h1>Dashboard</h1>
        <p>Manage gown inventory and review rental orders.</p>
      </header>

      <div className="admin-dashboard__grid">
        <Link to="/admin/gowns" className="admin-dashboard__card">
          <span className="admin-dashboard__icon" aria-hidden="true">01</span>
          <span className="admin-dashboard__copy">
            <span className="admin-dashboard__category">Inventory</span>
            <strong>Manage gowns</strong>
            <span>Add, edit, or remove gown listings.</span>
          </span>
          <span className="admin-dashboard__arrow" aria-hidden="true">→</span>
        </Link>

        <Link to="/admin/orders" className="admin-dashboard__card">
          <span className="admin-dashboard__icon" aria-hidden="true">02</span>
          <span className="admin-dashboard__copy">
            <span className="admin-dashboard__category">Reservations</span>
            <strong>Manage orders</strong>
            <span>Review customer orders and update their status.</span>
          </span>
          <span className="admin-dashboard__arrow" aria-hidden="true">→</span>
        </Link>
      </div>
    </div>
  );
}

export default AdminDashboardPage;