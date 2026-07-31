import { useEffect, useState } from "react";
import customerAPI from "../api/customerApi";

import {
  FaUsers,
  FaClock,
  FaTruck,
  FaCheckCircle,
} from "react-icons/fa";

function KPICards() {
  const [stats, setStats] = useState({
    activeCustomers: 0,
    pendingDocs: 0,
    todayMoves: 0,
    completed: 0,
  });

  useEffect(() => {
    fetchCustomers();
  }, []);

  const fetchCustomers = async () => {
    try {
      const res = await customerAPI.get("/customers");

      const customers = res.data;

      const activeCustomers = customers.length;

      const pendingDocs = customers.filter(
        (c) => c.documents !== "Complete"
      ).length;

      const todayMoves = customers.filter((c) => {
        if (!c.moveDate) return false;

        return (
          new Date(c.moveDate).toDateString() ===
          new Date().toDateString()
        );
      }).length;

      const completed =
        customers.length === 0
          ? 0
          : Math.round(
              (customers.filter(
                (c) => c.status === "Completed"
              ).length /
                customers.length) *
                100
            );

      setStats({
        activeCustomers,
        pendingDocs,
        todayMoves,
        completed,
      });
    } catch (err) {
      console.log(err);
    }
  };

  const cards = [
    {
      title: "Active Customers",
      value: stats.activeCustomers,
      icon: <FaUsers />,
      color: "bg-blue-500",
    },
    {
      title: "Pending Documents",
      value: stats.pendingDocs,
      icon: <FaClock />,
      color: "bg-orange-500",
    },
    {
      title: "Today's Moves",
      value: stats.todayMoves,
      icon: <FaTruck />,
      color: "bg-green-500",
    },
    {
      title: "Completed",
      value: `${stats.completed}%`,
      icon: <FaCheckCircle />,
      color: "bg-purple-500",
    },
  ];

  return (
    <div className="grid grid-cols-4 gap-6 mt-8">
      {cards.map((card) => (
        <div
          key={card.title}
          className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition"
        >
          <div className="flex justify-between items-center">
            <div>
              <p className="text-gray-500">
                {card.title}
              </p>

              <h1 className="text-4xl font-bold mt-2">
                {card.value}
              </h1>
            </div>

            <div
              className={`${card.color} h-14 w-14 rounded-xl flex items-center justify-center text-white text-2xl`}
            >
              {card.icon}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default KPICards;