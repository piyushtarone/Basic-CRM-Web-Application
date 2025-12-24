import { useEffect, useState } from "react";
import { api } from "../services/api";

type Lead = {
  _id: string;
  name: string;
  status: string;
  outcome?: string;
};

const UserDashboard = () => {
  const [leads, setLeads] = useState<Lead[]>([]);

  const loadLeads = async () => {
    const res = await api.get("/leads");
    setLeads(res.data);
  };

  useEffect(() => {
    loadLeads();
  }, []);

  const updateStatus = async (id: string, status: string) => {
    await api.patch(`/leads/${id}/status`, { status });
    loadLeads();
  };

  const setOutcome = async (id: string, outcome: string) => {
    await api.patch(`/leads/${id}/outcome`, { outcome });
    loadLeads();
  };

  const logout = () => {
    localStorage.clear();
    window.location.reload();
  };

  return (
    <div style={{ padding: 40 }}>
      <h1>User Dashboard</h1>
      <button onClick={logout}>Logout</button>

      <h3>My Leads</h3>

      <table border={1} cellPadding={10}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Status</th>
            <th>Outcome</th>
          </tr>
        </thead>
        <tbody>
          {leads.map((lead) => (
            <tr key={lead._id}>
              <td>{lead.name}</td>

              <td>
                <select
                  value={lead.status}
                  onChange={(e) =>
                    updateStatus(lead._id, e.target.value)
                  }
                >
                  <option>New</option>
                  <option>Follow Up</option>
                  <option>Prospect</option>
                  <option>Closed</option>
                </select>
              </td>

              <td>
                {lead.status === "Closed" && !lead.outcome && (
                  <>
                    <button onClick={() => setOutcome(lead._id, "Won")}>
                      Won
                    </button>
                    <button onClick={() => setOutcome(lead._id, "Lost")}>
                      Lost
                    </button>
                  </>
                )}
                {lead.outcome}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UserDashboard;
