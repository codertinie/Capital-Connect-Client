import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import MUIDataTable from "mui-datatables";
import { authenticatedFetch } from "../../../../api";
import Navbar from "../../Navbar";
import AddUsers from "./AddUsers";
import BackTop from "../../BackTop";
import "../../../Dashboard.css";

const ListInstructors = () => {
  const [instructors, setInstructors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [isAddOpen, setIsAddOpen] = useState(false);

  const loadInstructors = async () => {
    setLoading(true);
    setError("");
    try {
      const response = await authenticatedFetch("/instructors");
      if (!response.ok) throw new Error("Unable to load instructor records.");
      const data = await response.json();
      setInstructors(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadInstructors(); }, []);

  const rows = useMemo(() => instructors.map((instructor) => ({
    id: instructor.id,
    name: [instructor.first_name, instructor.last_name].filter(Boolean).join(" ") || instructor.username || "—",
    email: instructor.email || "—",
    gender: instructor.gender || "—",
    phone: instructor.phone_number || "—",
  })), [instructors]);

  const columns = [
    { name: "name", label: "Instructor", options: { filter: true, sort: true, customBodyRender: (value, meta) => <Link className="cc-table-link" to={`/instructorid/${rows[meta.rowIndex]?.id}`}>{value}</Link> } },
    { name: "email", label: "Email", options: { filter: true, sort: true } },
    { name: "gender", label: "Gender", options: { filter: true, sort: true } },
    { name: "phone", label: "Phone", options: { filter: false, sort: true } },
  ];
  const options = {
    filterType: "dropdown", responsive: "standard", selectableRows: "none",
    rowsPerPage: 10, rowsPerPageOptions: [5, 10, 15], download: true,
    downloadOptions: { filename: "capital-connect-instructors.csv" },
    print: false, viewColumns: true, elevation: 0,
    textLabels: { body: { noMatch: "No instructor records found." } },
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <main className="cc-list-page md:ml-64">
        <header className="cc-list-page__header">
          <div><p className="cc-dashboard__eyebrow">Administration / People</p><h1>Instructors</h1><p>Manage instructor accounts and review their profiles.</p></div>
          <button type="button" className="cc-primary-button" onClick={() => setIsAddOpen(true)}><ion-icon name="add-outline" /> Add instructor</button>
        </header>
        <div className="cc-booking-limit"><span className="cc-booking-limit__label">Registered instructors</span><strong>{instructors.length}</strong></div>
        {error && <div className="cc-alert cc-alert--error">{error}</div>}
        <section className="cc-panel" style={{ marginTop: 18 }}>
          {loading ? <div className="cc-empty">Loading instructor records…</div> : <MUIDataTable title="Instructor directory" data={rows} columns={columns} options={options} />}
        </section>
      </main>
      {isAddOpen && (
        <div className="cc-modal-backdrop" role="presentation" onClick={(event) => { if (event.target === event.currentTarget) setIsAddOpen(false); }}>
          <section className="cc-modal" role="dialog" aria-modal="true" aria-labelledby="add-instructor-title">
            <div className="cc-modal__heading"><h2 id="add-instructor-title">Add instructor</h2><button type="button" onClick={() => setIsAddOpen(false)} aria-label="Close dialog">×</button></div>
            <AddUsers />
            <div className="cc-modal__actions"><button type="button" className="cc-secondary-button" onClick={() => setIsAddOpen(false)}>Close</button><button type="button" className="cc-primary-button" onClick={loadInstructors}>Refresh list</button></div>
          </section>
        </div>
      )}
      <BackTop />
    </div>
  );
};
export default ListInstructors;
