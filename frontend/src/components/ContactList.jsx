import { useState } from "react";

export default function ContactList({ contacts, loading, onDelete }) {
  const [deletingId, setDeletingId] = useState(null);

  const handleDelete = async (id) => {
    setDeletingId(id);
    try {
      await onDelete(id);
    } finally {
      setDeletingId(null);
    }
  };

  if (loading) {
    return <p className="muted">Loading contacts…</p>;
  }

  if (!contacts.length) {
    return <p className="muted">No contacts yet. Add your first one above.</p>;
  }

  return (
    <div className="contact-list">
      <table>
        <thead>
          <tr><th>Name</th><th>Email</th><th>Phone</th><th>Message</th><th>Action</th></tr>
        </thead>
        <tbody>
          {contacts.map((c) => (
            <tr key={c._id}>
              <td>{c.name}</td>
              <td>{c.email}</td>
              <td>{c.phone}</td>
              <td className="message-col">{c.message || "—"}</td>
              <td>
                <button
                  className="ghost"
                  onClick={() => handleDelete(c._id)}
                  disabled={deletingId === c._id}
                >
                  {deletingId === c._id ? "Deleting..." : "Delete"}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
