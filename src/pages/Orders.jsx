import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getUserOrders } from '../services/orders';
import { getImagePath } from '../data/products';

export default function Orders() {
  const { currentUser } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchOrders() {
      if (!currentUser) return;
      try {
        setError(null);
        const data = await getUserOrders(currentUser.uid);
        setOrders(data);
      } catch (err) {
        console.error(err);
        setError(err.message || 'Failed to fetch orders');
      } finally {
        setLoading(false);
      }
    }
    fetchOrders();
  }, [currentUser]);

  if (loading) {
    return (
      <div className="orders-page container">
        <div className="loading-state">Loading your orders...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="orders-page container">
        <div className="error-card">
          <p>⚠️ {error}</p>
          <p className="error-hint">If this is a "failed-precondition" error, you might need to create a Firestore Index. Check your browser console (F12) for a link.</p>
          <button onClick={() => window.location.reload()} className="btn btn-outline">Retry</button>
        </div>
      </div>
    );
  }

  return (
    <div className="orders-page container">
      <h1 className="page-title">My Orders</h1>

      {orders.length === 0 ? (
        <div className="empty-orders">
          <p>You haven't placed any orders yet.</p>
          <Link to="/shop" className="btn btn-primary">Start Shopping</Link>
        </div>
      ) : (
        <div className="orders-list">
          {orders.map(order => (
            <div key={order.id} className="order-card">
              <div className="order-header">
                <div className="order-meta">
                  <span className="order-id">Order #{order.id.slice(-6).toUpperCase()}</span>
                  <span className="order-date">
                    {order.createdAt?.toDate ? order.createdAt.toDate().toLocaleDateString() : 'Recent'}
                  </span>
                </div>
                <div className={`order-status status-${order.status || 'pending'}`}>
                  {order.status || 'pending'}
                </div>
              </div>

              <div className="order-items">
                {order.items.map((item, idx) => (
                  <div key={idx} className="order-item">
                    <img src={getImagePath(item.image)} alt={item.name} className="item-thumb" />
                    <div className="item-info">
                      <span className="item-name">{item.name}</span>
                      <span className="item-details">{item.variant} x {item.quantity}</span>
                    </div>
                    <span className="item-price">৳{item.price * item.quantity}</span>
                  </div>
                ))}
              </div>

              <div className="order-footer">
                <div className="order-total">
                  <span>Total Amount:</span>
                  <span className="total-value">৳{order.pricing.total}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <style jsx>{`
        .orders-page {
          padding: 2rem 1rem;
          max-width: 800px;
          margin: 0 auto;
        }
        .page-title {
          font-family: var(--font-heading);
          color: var(--gold);
          margin-bottom: 2rem;
          text-align: center;
        }
        .empty-orders {
          text-align: center;
          background: var(--bg-elevated);
          padding: 3rem;
          border-radius: 20px;
          border: 1px solid var(--card-border);
        }
        .empty-orders p {
          margin-bottom: 1.5rem;
          color: var(--text-secondary);
        }
        .order-card {
          background: var(--bg-elevated);
          border: 1px solid var(--card-border);
          border-radius: 20px;
          padding: 1.5rem;
          margin-bottom: 1.5rem;
          animation: fadeIn 0.4s ease;
        }
        .order-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1.5rem;
          padding-bottom: 1rem;
          border-bottom: 1px solid var(--card-border);
        }
        .order-id {
          display: block;
          font-weight: 700;
          color: var(--text-primary);
        }
        .order-date {
          display: block;
          font-size: 0.85rem;
          color: var(--text-muted);
        }
        .order-status {
          text-transform: capitalize;
          padding: 0.4rem 1rem;
          border-radius: 100px;
          font-size: 0.8rem;
          font-weight: 700;
        }
        .status-pending { background: rgba(232, 168, 56, 0.1); color: var(--gold); }
        .status-shipped { background: rgba(45, 122, 58, 0.1); color: var(--green-light); }
        .status-delivered { background: rgba(45, 122, 58, 0.1); color: var(--green-light); }
        .status-cancelled { background: rgba(212, 70, 56, 0.1); color: var(--chilli-light); }

        .order-item {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 1rem;
        }
        .item-thumb {
          width: 50px;
          height: 50px;
          object-fit: cover;
          border-radius: 8px;
        }
        .item-info {
          flex: 1;
        }
        .item-name {
          display: block;
          font-weight: 600;
          font-size: 0.95rem;
        }
        .item-details {
          font-size: 0.85rem;
          color: var(--text-muted);
        }
        .item-price {
          font-weight: 600;
        }

        .order-footer {
          margin-top: 1rem;
          padding-top: 1rem;
          border-top: 1px dotted var(--card-border);
          display: flex;
          justify-content: flex-end;
        }
        .order-total {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }
        .total-value {
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--gold);
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
