import { useEffect, useState, useRef } from "react";
import { FaBell, FaCheck } from "react-icons/fa";
import notificationAPI from "../api/notificationApi";

function Topbar() {
  const user = JSON.parse(localStorage.getItem("user"));

  const [notifications, setNotifications] = useState([]);
  const [showNotifications, setShowNotifications] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    fetchNotifications();
  }, []);

  // Close dropdown on outside click
  useEffect(() => {
    const handler = (e) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target)
      ) {
        setShowNotifications(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const fetchNotifications = async () => {
    try {
      const res = await notificationAPI.get("/");
      setNotifications(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const markAsRead = async (id) => {
    try {
      await notificationAPI.put(`/${id}`);
      setNotifications((prev) =>
        prev.map((n) =>
          n._id === id ? { ...n, isRead: true } : n
        )
      );
    } catch (err) {
      console.log(err);
    }
  };

  const markAllAsRead = async () => {
    const unread = notifications.filter((n) => !n.isRead);
    await Promise.all(unread.map((n) => markAsRead(n._id)));
  };

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  const getTypeStyle = (type) => {
    switch (type) {
      case "warning": return "border-l-orange-500 bg-orange-50";
      case "success": return "border-l-green-500 bg-green-50";
      case "error":   return "border-l-red-500 bg-red-50";
      default:        return "border-l-blue-500 bg-blue-50";
    }
  };

  const getTypeDot = (type) => {
    switch (type) {
      case "warning": return "bg-orange-400";
      case "success": return "bg-green-400";
      case "error":   return "bg-red-400";
      default:        return "bg-blue-400";
    }
  };

  return (
    <div className="bg-white shadow-sm rounded-xl p-5 flex justify-between items-center relative">

      <div>
        <h1 className="text-2xl font-bold">
          AI Operations Dashboard
        </h1>
        <p className="text-gray-500 text-sm">
          Welcome back,{" "}
          <span className="font-medium text-gray-700">
            {user?.name}
          </span>
        </p>
      </div>

      <div className="flex items-center gap-4">

        {/* Notification Bell */}
        <div className="relative" ref={dropdownRef}>
          <button
            id="notification-bell"
            onClick={() => {
              setShowNotifications(!showNotifications);
              if (!showNotifications) fetchNotifications();
            }}
            className="relative bg-blue-600 text-white p-3 rounded-xl hover:bg-blue-700 transition"
          >
            <FaBell size={18} />
            {unreadCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold">
                {unreadCount > 9 ? "9+" : unreadCount}
              </span>
            )}
          </button>

          {/* Dropdown */}
          {showNotifications && (
            <div className="absolute right-0 mt-3 w-96 bg-white rounded-2xl shadow-2xl border border-gray-100 z-50">

              <div className="p-4 border-b flex justify-between items-center">
                <div>
                  <h2 className="font-bold text-lg">Notifications</h2>
                  {unreadCount > 0 && (
                    <p className="text-xs text-gray-500">
                      {unreadCount} unread
                    </p>
                  )}
                </div>
                {unreadCount > 0 && (
                  <button
                    onClick={markAllAsRead}
                    className="text-xs text-blue-600 hover:underline flex items-center gap-1"
                  >
                    <FaCheck size={10} />
                    Mark all read
                  </button>
                )}
              </div>

              <div className="max-h-[420px] overflow-y-auto divide-y divide-gray-50">
                {notifications.length === 0 ? (
                  <div className="p-6 text-center">
                    <p className="text-gray-400">No notifications yet.</p>
                  </div>
                ) : (
                  notifications.slice(0, 20).map((notification) => (
                    <div
                      key={notification._id}
                      onClick={() =>
                        !notification.isRead && markAsRead(notification._id)
                      }
                      className={`p-4 border-l-4 cursor-pointer hover:brightness-95 transition ${
                        !notification.isRead
                          ? getTypeStyle(notification.type)
                          : "bg-white border-l-gray-200"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-2 flex-1 min-w-0">
                          {!notification.isRead && (
                            <span
                              className={`h-2 w-2 rounded-full flex-shrink-0 ${getTypeDot(
                                notification.type
                              )}`}
                            />
                          )}
                          <div className="min-w-0">
                            <h3 className="font-semibold text-sm text-gray-800 truncate">
                              {notification.title}
                            </h3>
                            <p className="text-xs text-gray-600 mt-0.5 leading-relaxed">
                              {notification.message}
                            </p>
                            <p className="text-xs text-gray-400 mt-1">
                              {new Date(
                                notification.createdAt
                              ).toLocaleString("en-IN", {
                                day: "numeric",
                                month: "short",
                                hour: "2-digit",
                                minute: "2-digit",
                              })}
                            </p>
                          </div>
                        </div>
                        {notification.isRead && (
                          <FaCheck
                            size={10}
                            className="text-gray-300 flex-shrink-0 mt-1"
                          />
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>

              {notifications.length > 20 && (
                <div className="p-3 text-center border-t">
                  <p className="text-xs text-gray-400">
                    Showing latest 20 notifications
                  </p>
                </div>
              )}

            </div>
          )}
        </div>

        {/* User Avatar */}
        <div className="flex items-center gap-3">
          <div className="h-11 w-11 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 text-white flex items-center justify-center text-lg font-bold shadow">
            {user?.name?.charAt(0).toUpperCase()}
          </div>
          <div>
            <h2 className="font-semibold text-gray-800 text-sm">
              {user?.name}
            </h2>
            <p className="text-gray-500 text-xs capitalize">
              {user?.role}
            </p>
          </div>
        </div>

      </div>

    </div>
  );
}

export default Topbar;