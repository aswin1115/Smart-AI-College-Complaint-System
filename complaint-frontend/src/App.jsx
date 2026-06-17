import { useState, useEffect } from "react";

function App() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(false);

  const BACKEND_URL = "http://localhost:8080/api/complaints";

  const fetchAllComplaints = async () => {
    try {
      const res = await fetch(BACKEND_URL);
      if (res.ok) {
        const data = await res.json();
        setComplaints(data);
      }
    } catch (err) {
      console.error("Error fetching complaints:", err);
    }
  };

  useEffect(() => {
    fetchAllComplaints();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title || !description) return alert("Fields fill pannunga Aswin!");
    
    setLoading(true);
    const payload = {
      title,
      description,
      student: { id: 1 }
    };

    try {
      const res = await fetch(BACKEND_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      if (res.ok) {
        alert("Complaint Registered successfully with AI Prediction!");
        setTitle("");
        setDescription("");
        fetchAllComplaints();
      }
    } catch (err) {
      console.error("Error submitting:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateStatus = async (id) => {
    try {
      const res = await fetch(`${BACKEND_URL}/${id}/status?status=RESOLVED`, {
        method: "PUT"
      });
      if (res.ok) {
        alert("Status Updated to RESOLVED!");
        fetchAllComplaints();
      }
    } catch (err) {
      console.error("Status update error:", err);
    }
  };

  return (
    <div style={{ padding: "30px", fontFamily: "Segoe UI, sans-serif", backgroundColor: "#f5f7fa", minHeight: "100vh" }}>
      <h1 style={{ textAlign: "center", color: "#2c3e50" }}>🎓 Smart AI College Complaint Management System</h1>
      <hr style={{ margin: "20px 0", borderColor: "#ddd" }} />

      {/* STUDENT COMPLAINT SUBMISSION SECTION */}
      <div style={{ background: "#fff", padding: "25px", borderRadius: "8px", boxShadow: "0 4px 6px rgba(0,0,0,0.1)", maxWidth: "600px", margin: "0 auto 30px" }}>
        <h3 style={{ color: "#34495e", marginTop: 0 }}>📝 File a New Complaint (Student Dashboard)</h3>
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: "15px" }}>
            <label style={{ display: "block", marginBottom: "5px", fontWeight: "bold" }}>Complaint Title:</label>
            <input 
              type="text" 
              value={title} 
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Lab Fan Not Working"
              style={{ width: "100%", padding: "10px", borderRadius: "4px", border: "1px solid #ccc", boxSizing: "border-box" }}
            />
          </div>
          <div style={{ marginBottom: "15px" }}>
            <label style={{ display: "block", marginBottom: "5px", fontWeight: "bold" }}>Detailed Description:</label>
            <textarea 
              value={description} 
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Explain your problem here..."
              rows="4"
              style={{ width: "100%", padding: "10px", borderRadius: "4px", border: "1px solid #ccc", boxSizing: "border-box" }}
            />
          </div>
          <button 
            type="submit" 
            disabled={loading}
            style={{ backgroundColor: "#3498db", color: "#fff", border: "none", padding: "12px 20px", borderRadius: "4px", cursor: "pointer", width: "100%", fontSize: "16px", fontWeight: "bold" }}
          >
            {loading ? "AI Processing Data..." : "Submit Complaint via AI"}
          </button>
        </form>
      </div>

      {/* ADMIN COMPLAINTS DASHBOARD GRID */}
      <div style={{ background: "#fff", padding: "25px", borderRadius: "8px", boxShadow: "0 4px 6px rgba(0,0,0,0.1)" }}>
        <h3 style={{ color: "#34495e", marginTop: 0 }}>📊 Live System Complaints Registry (Admin Console)</h3>
        <table style={{ width: "100%", borderCollapse: "collapse", marginTop: "15px" }}>
          <thead>
            <tr style={{ backgroundColor: "#2c3e50", color: "#fff", textAlign: "left" }}>
              <th style={{ padding: "12px", border: "1px solid #ddd" }}>ID</th>
              <th style={{ padding: "12px", border: "1px solid #ddd" }}>Title</th>
              <th style={{ padding: "12px", border: "1px solid #ddd" }}>Description</th>
              <th style={{ padding: "12px", border: "1px solid #ddd" }}>AI Category</th>
              <th style={{ padding: "12px", border: "1px solid #ddd" }}>AI Priority</th>
              <th style={{ padding: "12px", border: "1px solid #ddd" }}>Current Status</th>
              <th style={{ padding: "12px", border: "1px solid #ddd" }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {complaints.length === 0 ? (
              <tr>
                <td colSpan="7" style={{ textAlign: "center", padding: "20px", color: "#7f8c8d" }}>No complaints logged yet or Backend Server off-la iruku.</td>
              </tr>
            ) : (
              complaints.map((item) => (
                <tr key={item.id} style={{ borderBottom: "1px solid #ddd" }}>
                  <td style={{ padding: "12px", border: "1px solid #ddd", fontWeight: "bold" }}>{item.id}</td>
                  <td style={{ padding: "12px", border: "1px solid #ddd" }}>{item.title}</td>
                  <td style={{ padding: "12px", border: "1px solid #ddd", fontSize: "14px" }}>{item.description}</td>
                  <td style={{ padding: "12px", border: "1px solid #ddd" }}><span style={{ backgroundColor: "#ecf0f1", padding: "4px 8px", borderRadius: "4px", fontSize: "13px", fontWeight: "bold" }}>{item.category}</span></td>
                  <td style={{ padding: "12px", border: "1px solid #ddd" }}>
                    <span style={{ 
                      backgroundColor: item.priority === "HIGH" ? "#ffdad9" : "#fff3cd", 
                      color: item.priority === "HIGH" ? "#c0392b" : "#856404",
                      padding: "4px 8px", borderRadius: "4px", fontSize: "13px", fontWeight: "bold" 
                    }}>{item.priority}</span>
                  </td>
                  <td style={{ padding: "12px", border: "1px solid #ddd" }}>
                    <span style={{ 
                      color: item.status === "RESOLVED" ? "#27ae60" : "#d35400", 
                      fontWeight: "bold" 
                    }}>{item.status}</span>
                  </td>
                  <td style={{ padding: "12px", border: "1px solid #ddd" }}>
                    {item.status !== "RESOLVED" ? (
                      <button 
                        onClick={() => handleUpdateStatus(item.id)}
                        style={{ backgroundColor: "#2ecc71", color: "#fff", border: "none", padding: "6px 12px", borderRadius: "4px", cursor: "pointer", fontWeight: "bold" }}
                      >
                        Resolve
                      </button>
                    ) : (
                      <span style={{ color: "#7f8c8d", fontSize: "13px" }}>Fixed ✅</span>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default App;