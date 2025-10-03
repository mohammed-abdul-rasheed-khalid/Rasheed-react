import { useReducer } from "react";
import { Routes, Route } from "react-router-dom";
import incidentsData from "./data";
import Home from "./Home";
import Header from "./Header";
import Welcome from "./Welcome";
import { DarkModeProvider } from "./DarkModeContext";

function incidentReducer(state, action) {
  switch (action.type) {
    case "ADD_INCIDENT":
      return [action.payload, ...state];
    case "DELETE_INCIDENT":
      return state.filter((inc) => inc.incident_id !== action.payload);
    default:
      return state;
  }
}

function App() {
  const [incidents, dispatch] = useReducer(incidentReducer, incidentsData);

  return (
    <DarkModeProvider>
      <Header />
      <Routes>
        {/* Home/Incidents Page */}
        <Route path="/incidents" element={<Home incidents={incidents} dispatch={dispatch} />} />

        {/* Welcome Page */}
        <Route path="/" element={<Welcome />} />
      </Routes>
    </DarkModeProvider>
  );
}

export default App;
