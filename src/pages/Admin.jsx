import React, { useEffect, useState } from "react";
import { auth, db, storage } from "../firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";
import {
  collection,
  getDocs,
  addDoc,
  deleteDoc,
  doc,
  updateDoc,
  query,
  orderBy,
} from "firebase/firestore";
import { useNavigate } from "react-router-dom";
import { ref, uploadBytesResumable, getDownloadURL } from "firebase/storage";

const Admin = () => {
  const [user, setUser] = useState(null);
  const [gallery, setGallery] = useState([]);
  const [newItem, setNewItem] = useState({
    title: "",
    imageUrl: "",
    category: "",
    date: "",
  });
  const [messages, setMessages] = useState([]);
  const [editingItem, setEditingItem] = useState(null);
  const [unreadCount, setUnreadCount] = useState(0);

  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (!currentUser) {
        navigate("/login");
      } else {
        setUser(currentUser);
        loadGallery();
        loadMessages();
      }
    });

    return () => unsubscribe();
  }, [navigate]);

  const loadGallery = async () => {
    const galleryRef = collection(db, "gallery");
    const data = await getDocs(galleryRef);
    setGallery(data.docs.map((doc) => ({ ...doc.data(), id: doc.id })));
  };

  const loadMessages = async () => {
    const messagesRef = query(
      collection(db, "messages"),
      orderBy("dateSent", "desc")
    );
    const data = await getDocs(messagesRef);
    const messagesData = data.docs.map((doc) => ({
      ...doc.data(),
      id: doc.id,
    }));
    setMessages(messagesData);

    const unread = messagesData.filter((msg) => !msg.read).length;
    setUnreadCount(unread);
  };

  const markAsRead = async (id) => {
    await updateDoc(doc(db, "messages", id), { read: true });
    loadMessages(); // Refresh the list
  };

  const deleteMessage = async (id) => {
    await deleteDoc(doc(db, "messages", id));
    loadMessages();
  };
  const handleAdd = async () => {
    if (!newItem.title || !newItem.imageUrl) return;

    const galleryRef = collection(db, "gallery");

    await addDoc(galleryRef, {
      title: newItem.title,
      imageUrl: newItem.imageUrl,
      category: newItem.category,
      date: newItem.date || new Date().toISOString(),
    });

    setNewItem({ title: "", imageUrl: "", category: "", date: "" });
    loadGallery();
  };

  const handleDelete = async (id) => {
    await deleteDoc(doc(db, "gallery", id));
    loadGallery();
  };

  const handleEditStart = (item) => {
    setEditingItem(item);
  };

  const handleUpdate = async () => {
    if (!editingItem.title || !editingItem.imageUrl) return;

    const itemRef = doc(db, "gallery", editingItem.id);

    await updateDoc(itemRef, {
      title: editingItem.title,
      imageUrl: editingItem.imageUrl,
      category: editingItem.category,
      date: editingItem.date,
    });

    setEditingItem(null);
    loadGallery();
  };

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/login");
  };

  return (
    <div style={{ padding: "2rem", maxWidth: "900px", margin: "0 auto" }}>
      <h1>Welcome, {user?.email}</h1>
      <button onClick={handleLogout} style={{ marginBottom: "1rem" }}>
        Logout
      </button>

      <h2>Add New Portfolio Item</h2>
      <input
        placeholder="Title"
        value={newItem.title}
        onChange={(e) => setNewItem({ ...newItem, title: e.target.value })}
        style={{ display: "block", marginBottom: "8px", width: "100%" }}
      />
      <input
        placeholder="Image URL"
        value={newItem.imageUrl}
        onChange={(e) => setNewItem({ ...newItem, imageUrl: e.target.value })}
        style={{ display: "block", marginBottom: "8px", width: "100%" }}
      />

      <input
        placeholder="Category"
        value={newItem.category}
        onChange={(e) => setNewItem({ ...newItem, category: e.target.value })}
        style={{ display: "block", marginBottom: "8px", width: "100%" }}
      />
      <input
        type="date"
        value={newItem.date}
        onChange={(e) => setNewItem({ ...newItem, date: e.target.value })}
        style={{ display: "block", marginBottom: "8px", width: "100%" }}
      />

      <button onClick={handleAdd} style={{ marginBottom: "2rem" }}>
        Add to Gallery
      </button>

      <h2>Manage Portfolio Items</h2>
      {gallery.length === 0 ? (
        <p>No items found.</p>
      ) : (
        <ul style={{ listStyle: "none", padding: 0 }}>
          {gallery.map((item) => (
            <li
              key={item.id}
              style={{
                border: "1px solid #ccc",
                marginBottom: "1rem",
                padding: "1rem",
              }}
            >
              <img
                src={item.imageUrl}
                alt={item.title}
                style={{
                  width: "100%",
                  maxHeight: "200px",
                  objectFit: "cover",
                }}
              />
              {editingItem?.id === item.id ? (
                <>
                  <input
                    value={editingItem.title}
                    onChange={(e) =>
                      setEditingItem({ ...editingItem, title: e.target.value })
                    }
                    style={{ width: "100%", marginBottom: "8px" }}
                  />
                  <input
                    value={editingItem.imageUrl}
                    onChange={(e) =>
                      setEditingItem({
                        ...editingItem,
                        imageUrl: e.target.value,
                      })
                    }
                    style={{ width: "100%", marginBottom: "8px" }}
                  />
                  <input
                    value={editingItem.category}
                    onChange={(e) =>
                      setEditingItem({
                        ...editingItem,
                        category: e.target.value,
                      })
                    }
                    style={{ width: "100%", marginBottom: "8px" }}
                  />
                  <input
                    type="date"
                    value={
                      editingItem.date ? editingItem.date.slice(0, 10) : ""
                    }
                    onChange={(e) =>
                      setEditingItem({
                        ...editingItem,
                        date: e.target.value,
                      })
                    }
                    style={{ width: "100%", marginBottom: "8px" }}
                  />
                  <button
                    onClick={handleUpdate}
                    style={{ marginRight: "1rem" }}
                  >
                    Save
                  </button>
                  <button onClick={() => setEditingItem(null)}>Cancel</button>
                </>
              ) : (
                <>
                  <p>
                    <strong>{item.title}</strong> — {item.category}
                  </p>
                  <p>
                    <em>
                      {item.date
                        ? new Date(item.date).toLocaleDateString()
                        : "No date"}
                    </em>
                  </p>
                  <button
                    onClick={() => handleDelete(item.id)}
                    style={{ color: "red", marginRight: "1rem" }}
                  >
                    Delete
                  </button>
                  <button onClick={() => handleEditStart(item)}>Edit</button>
                </>
              )}
            </li>
          ))}
        </ul>
      )}

      <div className="messages-section">
        <div className="messages-header">
          <h2>
            <i className="fas fa-envelope"></i> Client Messages
            {unreadCount > 0 && (
              <span className="unread-badge">{unreadCount} unread</span>
            )}
          </h2>
          <button className="refresh-btn" onClick={loadMessages}>
            <i className="fas fa-sync-alt"></i> Refresh
          </button>
        </div>

        {messages.length === 0 ? (
          <div className="no-messages">
            <i className="fas fa-inbox"></i>
            <p>No messages yet</p>
          </div>
        ) : (
          <div className="messages-list">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`message-card ${msg.read ? "" : "unread"}`}
              >
                <div className="message-header">
                  <div className="sender-info">
                    <div className="sender-name">{msg.name}</div>
                    <div className="sender-contact">
                      <span className="sender-email">
                        <i className="fas fa-envelope"></i> {msg.email}
                      </span>
                      {msg.phone && (
                        <span className="sender-phone">
                          <i className="fas fa-phone"></i> {msg.phone}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="message-date">
                    {msg.dateSent?.toDate
                      ? msg.dateSent.toDate().toLocaleString()
                      : "No date"}
                  </div>
                </div>

                <div className="message-content">
                  <p>{msg.message}</p>
                </div>

                <div className="message-actions">
                  {!msg.read && (
                    <button
                      className="mark-read-btn"
                      onClick={() => markAsRead(msg.id)}
                    >
                      <i className="fas fa-check"></i> Mark as Read
                    </button>
                  )}
                  <button
                    className="delete-btn"
                    onClick={() => deleteMessage(msg.id)}
                  >
                    <i className="fas fa-trash"></i> Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Admin;
