import React, { useEffect, useState } from "react";
import axios from "axios";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
);

function App() {
  const [sales, setSales] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/sales")
      .then((res) => {
        setSales(res.data);
      })
      .catch((err) => {
        console.log("API Error:", err);
      });
  }, []);

  const chartData = {
    labels: sales.map((item) => item.product),
    datasets: [
      {
        label: "Sales Amount",
        data: sales.map((item) => item.amount),
        backgroundColor: "rgba(54, 162, 235, 0.6)"
      }
    ]
  };

  return (
    <div style={{ width: "600px", margin: "50px auto" }}>
      <h2>Sales Dashboard</h2>
      {sales.length > 0 ? (
        <Bar data={chartData} />
      ) : (
        <p>No sales data found</p>
      )}
    </div>
  );
}

export default App;