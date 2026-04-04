import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { getAllOrders, updateOrderStatus } from '../services/orders';
import { useToast } from '../context/ToastContext';

export default function AdminOrders() {
  const { currentUser } = useAuth();
  const { addToast } = useToast();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchAll() {
      try {
        const data = await getAllOrders();
        setOrders(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }
    fetchAll();
  }, []);

  async function handleStatusChange(orderId, newStatus) {
    try {
      await updateOrderStatus(orderId, newStatus);
      setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status: newStatus } : o));
      addToast(`Order marked as ${newStatus}`, 'success');
    } catch (error) {
      addToast('Failed to update status', 'error');
    }
  }

  // Admin check - restricted to your email
  if (!currentUser || currentUser.email !== 'tasjidhasansafayet@gmail.com') {
    return (
      <div className="admin-page container">
        <div className="error-card">
          <h2>Access Denied</h2>
          <p>This page is only accessible by the store administrator.</p>
        </div>
      </div>
    );
  }

  if (loading) {
    return <div className="admin-page container">Loading all orders...</div>;
  }

  return (
    <div className="admin-page container">
      <h1 className="page-title">Admin Dashboard: All Orders</h1>

      <div className="admin-orders-table-wrap">
        <table className="admin-orders-table">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Customer</th>
              <th>Contact</th>
              <th>Items</th>
              <th>Total</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {orders.map(order => (
              <tr key={order.id}>
                <td className="order-id-cell">#{order.id.slice(-6).toUpperCase()}</td>
                <td>
                  <div className="customer-info">
                    <strong>{order.customer.name}</strong>
                    <p className="email-meta">{order.customer.email}</p>
                  </div>
                </td>
                <td>
                  <p>{order.customer.phone}</p>
                  <p className="address-meta">{order.customer.city}</p>
                </td>
                <td>
                  {order.items.length} items
                </td>
                <td className="total-cell">৳{order.pricing.total}</td>
                <td>
                  <span className={`status-badge status-${order.status || 'pending'}`}>
                    {order.status || 'pending'}
                  </span>
                </td>
                <td>
                  <select 
                    value={order.status || 'pending'}
                    onChange={(e) => handleStatusChange(order.id, e.target.value)}
                    className="status-select"
                  >
                    <option value="pending">Pending</option>
                    <option value="shipped">Shipped</option>
                    <option value="delivered">Delivered</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <style jsx>{`
        .admin-page {
          padding: 2rem 1rem;
          max-width: 1200px;
          margin: 0 auto;
        }
        .page-title {
          font-family: var(--font-heading);
          color: var(--gold);
          margin-bottom: 2rem;
        }
        .admin-orders-table-wrap {
          background: var(--bg-elevated);
          border-radius: 20px;
          border: 1px solid var(--card-border);
          overflow-x: auto;
        }
        .admin-orders-table {
          width: 100%;
          border-collapse: collapse;
          text-align: left;
        }
        .admin-orders-table th, 
        .admin-orders-table td {
          padding: 1.25rem 1rem;
          border-bottom: 1px solid var(--card-border);
        }
        .admin-orders-table th {
          background: rgba(255, 255, 255, 0.02);
          color: var(--text-muted);
          font-weight: 600;
          font-size: 0.85rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }
        .order-id-cell {
          font-family: monospace;
          color: var(--gold);
          font-weight: 600;
        }
        .email-meta, .address-meta {
          font-size: 0.8rem;
          color: var(--text-muted);
        }
        .total-cell {
          font-weight: 600;
        }
        .status-badge {
          display: inline-block;
          padding: 0.25rem 0.75rem;
          border-radius: 100px;
          font-size: 0.75rem;
          font-weight: 700;
          text-transform: capitalize;
        }
        .status-pending { background: rgba(232, 168, 56, 0.1); color: var(--gold); }
        .status-shipped { background: rgba(100, 100, 255, 0.1); color: #88aaff; }
        .status-delivered { background: rgba(45, 122, 58, 0.1); color: var(--green-light); }
        .status-cancelled { background: rgba(212, 70, 56, 0.1); color: var(--chilli-light); }

        .status-select {
          background: var(--bg);
          color: var(--text-primary);
          border: 1px solid var(--card-border);
          padding: 0.4rem;
          border-radius: 8px;
          font-size: 0.85rem;
          cursor: pointer;
        }
      `}</style>
    </div>
  );
}
