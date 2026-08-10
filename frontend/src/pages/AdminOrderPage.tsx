import { useState, useEffect } from "react";
import { getOrders, updateOrderStatus } from "../services/orderService";
import type { Order, OrderStatus } from "../models/Order";

const ORDER_STATUSES: OrderStatus[] = [
  "Enquiry",
  "Pending",
  "Confirmed",
  "Delivered",
  "Complete",
];

const STATUS_CONFIG: Record<
  string,
  { bg: string; text: string; border: string; icon: string }
> = {
  Enquiry: {
    bg: "bg-amber-50",
    text: "text-amber-800",
    border: "border-amber-300",
    icon: "📋",
  },
  Pending: {
    bg: "bg-blue-50",
    text: "text-blue-800",
    border: "border-blue-300",
    icon: "⏳",
  },
  Confirmed: {
    bg: "bg-indigo-50",
    text: "text-indigo-800",
    border: "border-indigo-300",
    icon: "✅",
  },
  Delivered: {
    bg: "bg-purple-50",
    text: "text-purple-800",
    border: "border-purple-300",
    icon: "🚚",
  },
  Complete: {
    bg: "bg-emerald-50",
    text: "text-emerald-800",
    border: "border-emerald-300",
    icon: "🎉",
  },
};

function AdminOrderPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [updatingId, setUpdatingId] = useState<number | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const refreshOrders = async () => {
    try {
      const data = await getOrders();
      setOrders(data);
    } catch {
      setError(
        "⚠️ Failed to load orders. Service may be temporarily unavailable."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refreshOrders();
  }, []);

  const handleStatusChange = async (orderId: number, newStatus: string) => {
    setUpdatingId(orderId);
    try {
      await updateOrderStatus(orderId, newStatus);
      setOrders((prev) =>
        prev.map((o) => (o.id === orderId ? { ...o, orderStatus: newStatus } : o))
      );
      showToast(`Order #${orderId} status updated to "${newStatus}"`);
    } catch (err) {
      console.error(err);
      alert(`Failed to update status for Order #${orderId}`);
    } finally {
      setUpdatingId(null);
    }
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  const filteredOrders = orders.filter((order) => {
    const matchesFilter =
      statusFilter === "All" ||
      order.orderStatus.toLowerCase() === statusFilter.toLowerCase();
    const matchesSearch =
      order.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.id.toString().includes(searchQuery);
    return matchesFilter && matchesSearch;
  });

  const getStatusCount = (status: string) =>
    orders.filter((o) => o.orderStatus.toLowerCase() === status.toLowerCase())
      .length;

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
          <p className="text-gray-500 text-sm">Loading orders...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded-lg">
          {error}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-5 right-5 z-50 bg-emerald-600 text-white px-5 py-3 rounded-lg shadow-lg flex items-center gap-2 animate-bounce">
          <span>✨</span>
          <span className="font-medium text-sm">{toastMessage}</span>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">📦 Manage Orders</h1>
          <p className="text-gray-600 text-sm mt-1">
            View customer orders and update their current status.
          </p>
        </div>
        <button
          onClick={refreshOrders}
          className="self-start sm:self-auto bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold px-4 py-2 rounded-lg text-sm transition flex items-center gap-2"
        >
          🔄 Refresh Orders
        </button>
      </div>

      {/* Status Metrics Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3 mb-8">
        <div
          onClick={() => setStatusFilter("All")}
          className={`cursor-pointer p-4 rounded-xl border transition ${
            statusFilter === "All"
              ? "bg-gray-800 text-white border-gray-800 shadow-md"
              : "bg-white text-gray-700 border-gray-200 hover:border-gray-300"
          }`}
        >
          <div className="text-xs uppercase tracking-wider font-semibold opacity-75">
            All Orders
          </div>
          <div className="text-2xl font-bold mt-1">{orders.length}</div>
        </div>

        {ORDER_STATUSES.map((status) => {
          const config = STATUS_CONFIG[status];
          const count = getStatusCount(status);
          const isSelected = statusFilter.toLowerCase() === status.toLowerCase();
          return (
            <div
              key={status}
              onClick={() => setStatusFilter(status)}
              className={`cursor-pointer p-4 rounded-xl border transition ${
                isSelected
                  ? `${config.bg} ${config.text} ${config.border} ring-2 ring-blue-400 shadow-sm`
                  : "bg-white text-gray-700 border-gray-200 hover:border-gray-300"
              }`}
            >
              <div className="flex items-center justify-between text-xs font-semibold">
                <span>{config.icon} {status}</span>
              </div>
              <div className="text-2xl font-bold mt-1">{count}</div>
            </div>
          );
        })}
      </div>

      {/* Controls / Filter & Search */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-6 flex flex-col md:flex-row gap-4 justify-between items-center">
        <div className="relative w-full md:w-80">
          <input
            type="text"
            placeholder="Search by customer name or order ID..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <span className="absolute left-3 top-2.5 text-gray-400 text-sm">🔍</span>
        </div>

        <div className="flex items-center gap-2 w-full md:w-auto">
          <span className="text-sm font-medium text-gray-600 whitespace-nowrap">
            Filter Status:
          </span>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-2 text-sm bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="All">All Statuses ({orders.length})</option>
            {ORDER_STATUSES.map((status) => (
              <option key={status} value={status}>
                {status} ({getStatusCount(status)})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Orders List */}
      {filteredOrders.length === 0 ? (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
          <p className="text-gray-500 text-lg">No orders found matching criteria.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredOrders.map((order) => {
            const currentStatus = order.orderStatus;
            const config =
              STATUS_CONFIG[currentStatus] || STATUS_CONFIG["Enquiry"];
            const isUpdating = updatingId === order.id;

            return (
              <div
                key={order.id}
                className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gray-100 pb-4 mb-4">
                  <div>
                    <div className="flex items-center gap-3">
                      <h3 className="text-lg font-bold text-gray-800">
                        Order #{order.id}
                      </h3>
                      <span
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${config.bg} ${config.text} ${config.border}`}
                      >
                        {config.icon} {currentStatus}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mt-1">
                      Customer: <span className="font-semibold text-gray-800">{order.customerName}</span>
                    </p>
                  </div>

                  {/* Status Dropdown Selector */}
                  <div className="flex items-center gap-3 bg-gray-50 p-3 rounded-lg border border-gray-200">
                    <label className="text-xs font-semibold text-gray-600 uppercase tracking-wide">
                      OrderStatus:
                    </label>
                    <div className="relative">
                      <select
                        disabled={isUpdating}
                        value={ORDER_STATUSES.includes(currentStatus as OrderStatus) ? currentStatus : "Enquiry"}
                        onChange={(e) =>
                          handleStatusChange(order.id, e.target.value)
                        }
                        className="bg-white border border-gray-300 rounded-md px-3 py-1.5 text-sm font-semibold text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 cursor-pointer"
                      >
                        {ORDER_STATUSES.map((status) => (
                          <option key={status} value={status}>
                            {status}
                          </option>
                        ))}
                      </select>
                    </div>
                    {isUpdating && (
                      <div className="w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
                    )}
                  </div>
                </div>

                {/* Dates & Financials */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4 text-sm bg-gray-50/50 p-3 rounded-lg border border-gray-100">
                  <div>
                    <span className="text-gray-500">Order Date: </span>
                    <span className="font-medium text-gray-800">
                      {order.orderDate
                        ? new Date(order.orderDate).toLocaleDateString()
                        : "N/A"}
                    </span>
                  </div>
                  <div>
                    <span className="text-gray-500">Delivery Date: </span>
                    <span className="font-medium text-gray-800">
                      {new Date(order.deliveryDate).toLocaleDateString()}
                    </span>
                  </div>
                  <div>
                    <span className="text-gray-500">Total Amount: </span>
                    <span className="font-bold text-blue-600">
                      {order.totalAmount.toFixed(2)} €
                    </span>
                  </div>
                </div>

                {/* Items Breakdown */}
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2">
                    Ordered Gowns ({order.items.length})
                  </h4>
                  <div className="divide-y divide-gray-100 bg-white border border-gray-100 rounded-lg overflow-hidden">
                    {order.items.map((item, idx) => (
                      <div
                        key={idx}
                        className="p-3 flex items-center justify-between text-sm hover:bg-gray-50/50"
                      >
                        <div className="font-medium text-gray-800">
                          🎓 {item.gownName}
                        </div>
                        <div className="flex items-center gap-6 text-gray-600">
                          <span>Qty: <strong className="text-gray-800">{item.quantity}</strong></span>
                          <span>Unit: {item.unitPrice.toFixed(2)} €</span>
                          <span className="font-semibold text-gray-800">
                            Total: {item.totalPrice.toFixed(2)} €
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default AdminOrderPage;
