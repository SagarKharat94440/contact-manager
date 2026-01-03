import { useEffect, useState } from "react";
import axios from "axios";
import ContactForm from "./components/ContactForm";
import ContactList from "./components/ContactList";
import "./App.css";

const API_BASE = process.env.REACT_APP_API_URL || ""; // falls back to CRA proxy

function App() {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [flash, setFlash] = useState("");

  useEffect(() => {
    const fetchContacts = async () => {
      try {
        const res = await axios.get(`${API_BASE}/api/contacts`);
        setContacts(res.data);
      } catch (err) {
        setError("Unable to load contacts. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchContacts();
  }, []);

  const handleAdd = (contact) => {
    setContacts((prev) => [contact, ...prev]);
    setFlash("Contact saved successfully.");
    setTimeout(() => setFlash(""), 3500);
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API_BASE}/api/contacts/${id}`);
      setContacts((prev) => prev.filter((c) => c._id !== id));
      setFlash("Contact deleted.");
      setTimeout(() => setFlash(""), 2500);
    } catch (_err) {
      setError("Delete failed. Please retry.");
    }
  };

  return (
    <div className="app-shell">
      <header className="hero">
        <div>
          <p className="eyebrow">MERN Contact Manager</p>
          
        </div>
      </header>

      <main className="content">
        {flash && <div className="toast success">{flash}</div>}
        {error && <div className="toast error">{error}</div>}

        <section className="grid">
          <div className="panel">
            <div className="panel-heading">
              <h2>Add a contact</h2>
              <p>Required: name, phone, and a valid email.</p>
            </div>
            <ContactForm onAdd={handleAdd} apiBase={API_BASE} onError={setError} />
          </div>

          <div className="panel">
            <div className="panel-heading">
              <h2>Recent contacts</h2>
              <p>{contacts.length} saved</p>
            </div>
            <ContactList
              contacts={contacts}
              loading={loading}
              onDelete={handleDelete}
            />
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
