import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const DashboardPage = () => {
  const navigate = useNavigate();
  const [data, setData] = useState<any>({});

  const fetchData = async () => {
    const response = await axios.get("http://localhost:8000/user/dashboard", {
      headers: {
        Authorization: "Bearer " + localStorage.getItem("accessToken"),
      },
    });

    setData(response.data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div style={{ padding: "30px" }}>
      <h2>Dashboard</h2>
      <h3>Total Income: ${data.totalIncome}</h3>
      <h3>Total Expense: ${data.totalExpense}</h3>
      <h3>Balance: ${data.balance}</h3>

      <button onClick={() => navigate("/")}>Logout</button>
    </div>
  );
};

export default DashboardPage;
