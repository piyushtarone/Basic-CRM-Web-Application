import { useEffect, useState } from "react";
import { api } from "../services/api";
import "../styles/dashboard.css";

type Lead = {
  _id: string;
  name: string;
  email?: string;
  phone?: string;
  company?: string;
  status: string;
  result?: string;
};

const Dashboard = () => {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [lead, setLead] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
  });

  const loadLeads = async () => {
    const res = await api.get("/leads");
    setLeads(res.data);
  };

  useEffect(() => {
    loadLeads();
  }, []);

  const addLead = async () => {
    if (!lead.name.trim()) {
      alert("Lead name is required");
      return;
    }

    await api.post("/leads", lead);
    setLead({ name: "", email: "", phone: "", company: "" });
    loadLeads();
  };

  const updateStatus = async (id: string, status: string) => {
    await api.patch(`/leads/${id}/status`, { status });
    loadLeads();
  };

  const updateResult = async (id: string, result: string) => {
    await api.patch(`/leads/${id}/result`, { result });
    loadLeads();
  };

  const exportExcel = async () => {
    const res = await api.get("/leads/export/excel", {
      responseType: "blob",
    });

    const blob = new Blob([res.data]);
    const url = window.URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "crm_data.xlsx";
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const logout = () => {
    localStorage.clear();
    window.location.reload();
  };

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h1>CRM Dashboard</h1>
        <div>
          <button className="btn secondary" onClick={exportExcel}>
            Export Excel
          </button>
          <button className="btn danger" onClick={logout}>
            Logout
          </button>
        </div>
      </header>

      <div className="card">
        <h3>Add New Lead</h3>
        <div className="form-grid">
          <input
            placeholder="Name"
            value={lead.name}
            onChange={(e) => setLead({ ...lead, name: e.target.value })}
          />
          <input
            placeholder="Email"
            value={lead.email}
            onChange={(e) => setLead({ ...lead, email: e.target.value })}
          />
          <input
            placeholder="Phone"
            value={lead.phone}
            onChange={(e) => setLead({ ...lead, phone: e.target.value })}
          />
          <input
            placeholder="Company"
            value={lead.company}
            onChange={(e) => setLead({ ...lead, company: e.target.value })}
          />
        </div>
        <button className="btn primary" onClick={addLead}>
          Add Lead
        </button>
      </div>

      <div className="card">
        <h3>All Leads</h3>
        <table className="leads-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Status</th>
              <th>Result</th>
            </tr>
          </thead>
          <tbody>
            {leads.map((l) => (
              <tr key={l._id}>
                <td>{l.name}</td>

                <td>
                  <select
                    value={l.status}
                    onChange={(e) =>
                      updateStatus(l._id, e.target.value)
                    }
                  >
                    <option>New</option>
                    <option>Follow Up</option>
                    <option>Prospect</option>
                    <option>Closed</option>
                  </select>
                </td>

<td>
  <select
    disabled={l.status !== "closed" && l.status !== "Closed"}
    value={l.result || ""}
    onChange={(e) => updateResult(l._id, e.target.value)}
    style={{
      opacity: l.status !== "Closed" ? 0.6 : 1,
      cursor: l.status !== "Closed" ? "not-allowed" : "pointer",
    }}
  >
    <option value="">
      {l.status !== "Closed" ? "Close lead first" : "Select result"}
    </option>
    <option value="Won">Won</option>
    <option value="Lost">Lost</option>
  </select>
</td>

              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Dashboard;
