import { useContext } from "react";
import { DarkModeContext } from "./DarkModeContext";
import styles from "./Incident.module.css";
import {Button} from '@mui/material';

function Incident({ incident, onDelete }) {
  const { darkMode } = useContext(DarkModeContext);

  return (
    <div className={`${styles.card} ${darkMode ? styles.dark : styles.light}`}>
      <h3>{incident.incident_id}</h3>
      <p><b>Status:</b> {incident.status}</p>
      <p><b>Priority:</b> {incident.priority}</p>
      <p><b>Severity:</b> {incident.severity}</p>

      <Button sx={{mt:'10px'}} variant='contained' color="error"
        onClick={() => onDelete(incident.incident_id)}
        style={{
          marginTop: "10px",
          background: "#810d00ff",
          color: "white",
          border: "none",
          padding: "12px 12px",
          borderRadius: "2px",
          cursor: "pointer"
        }}
      >
        Delete
      </Button>
    </div>
  );
}

export default Incident;
