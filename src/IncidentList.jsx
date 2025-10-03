import Incident from "./incident";
import styles from "./IncidentList.module.css";
import { useState, useContext } from "react";
import { DarkModeContext } from "./DarkModeContext";

function IncidentList({ data, onDelete, onAdd }) {
  const { darkMode } = useContext(DarkModeContext);

  const [form, setForm] = useState({
    incident_id: "",
    priority: "Low",
    severity: "4 - Minor",
    status: "Open"
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.incident_id.trim()) return;
    onAdd({
      incident_id: form.incident_id,
      priority: form.priority,
      severity: form.severity,
      status: form.status
    });
    setForm({ incident_id: "", priority: "Low", severity: "4 - Minor", status: "Open" });
  };

  return (
    <div className={darkMode ? styles.dark : styles.light}>
      <form onSubmit={handleSubmit} className={styles.incidentForm}>
        <input
          name="incident_id"
          placeholder="Enter incident id"
          value={form.incident_id}
          onChange={handleChange}
          className={styles.incidentInput}
        />
        <select name="priority" value={form.priority} onChange={handleChange} className={styles.incidentSelect}>
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>
        <select name="severity" value={form.severity} onChange={handleChange} className={styles.incidentSelect}>
          <option>1 - Critical</option>
          <option>2 - High</option>
          <option>3 - Medium</option>
          <option>4 - Minor</option>
        </select>
        <select name="status" value={form.status} onChange={handleChange} className={styles.incidentSelect}>
          <option>Open</option>
          <option>In Progress</option>
          <option>Resolved</option>
        </select>
        <button type="submit" className={styles.incidentButton}>Save</button>
      </form>

      <div className={styles.container}>
        {data.map((incident) => (
          <Incident
            key={incident.incident_id}
            incident={incident}
            onDelete={() => onDelete(incident.incident_id)}
          />
        ))}
      </div>
    </div>
  );
}

export default IncidentList;
