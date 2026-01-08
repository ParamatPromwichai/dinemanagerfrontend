import axios from "axios";
import { useEffect, useState } from "react";

// 1. เพิ่ม field username ใน Interface
interface History {
  username?: string; // เพิ่มตัวนี้ (ใส่ ? เผื่อไว้)
  login_time: string;
  ip: string;
  device: string;
}

function Dashboard() {
  const [username, setUsername] = useState<string>("");
  const [role, setRole] = useState<string>(""); // 2. สร้าง State เก็บ Role
  const [history, setHistory] = useState<History[]>([]);

  useEffect(() => {
    const token = localStorage.getItem("access_token");

    if (!token) {
      window.location.href = "/";
      return;
    }

    // 🔹 ดึง profile และ role
    axios
      .get("https://dinemanagerapi.onrender.com/api/profile", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        setUsername(res.data.username);
        setRole(res.data.role); // เก็บ Role ที่ได้จาก Server

        // 🔹 เช็ค Role เพื่อเลือก URL ที่จะดึงข้อมูล
        // ถ้าเป็น admin ให้ดึงทั้งหมด, ถ้าไม่ใช่ ให้ดึงแค่ของตัวเอง
        const historyUrl = res.data.role === 'admin' 
          ? "https://dinemanagerapi.onrender.com/api/admin/login-history"
          : "https://dinemanagerapi.onrender.com/api/login-history";

        return axios.get(historyUrl, {
          headers: { Authorization: `Bearer ${token}` },
        });
      })
      .then((res) => {
        setHistory(res.data);
      })
      .catch((err) => {
        console.error(err);
        // ถ้า error หนักๆ ค่อย logout
        if (err.response && err.response.status === 401) {
             localStorage.removeItem("access_token");
             window.location.href = "/";
        }
      });
  }, []);

  const logout = () => {
    localStorage.removeItem("access_token");
    window.location.href = "/";
  };

  return (
    <div>
      <h1>Restaurant Dashboard</h1>
      <p>
        Welcome, <strong>{username}</strong> ({role})
      </p>

      <hr />

      <ul>
        <li>📦 Manage Menu</li>
        <li>🧾 Orders</li>
        <li>💰 Sales Report</li>
        <li>👨‍🍳 Staff Management</li>
      </ul>

      <hr />

      <h2>{role === 'admin' ? "All Users Login History" : "My Login History"}</h2>

      <table border={1} cellPadding={5} style={{ width: "100%", textAlign: "left" }}>
        <thead>
          <tr>
            {/* 3. ถ้าเป็น admin ให้โชว์คอลัมน์ User */}
            {role === 'admin' && <th>User</th>} 
            <th>Time</th>
            <th>IP Address</th>
            <th>Device</th>
          </tr>
        </thead>
        <tbody>
          {history.map((h, i) => (
            <tr key={i}>
              {/* 4. แสดงชื่อคนล็อกอินถ้าเป็น admin */}
              {role === 'admin' && <td>{h.username || username}</td>}
              <td>{new Date(h.login_time).toLocaleString()}</td>
              <td>{h.ip}</td>
              <td>{h.device}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <br />
      <button onClick={logout}>Logout</button>
    </div>
  );
}

export default Dashboard;