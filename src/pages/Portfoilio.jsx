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
} from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { useNavigate } from "react-router-dom";
import { v4 as uuidv4 } from "uuid";

const AdminPanel = () => {
  const [user, setUser] = useState(null);
  const [gallery, setGallery] = useState([]);
  const [newItem, setNewItem] = useState({
    title: "",
    imageFile: null,
    category: "",
    date: "",
  });
  const [messages, setMessages] = useState([]);
  const [editingItem, setEditingItem] = useState(null);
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
    const messagesRef = collection(db, "messages");
    const data = await getDocs(messagesRef);
    setMessages(data.docs.map((doc) => ({ ...doc.data(), id: doc.id })));
  };

  const handleAdd = async () => {
    if (!newItem.title || !newItem.imageFile) return;

    // Upload image to Firebase Storage
    const imageRef = ref(
      storage,
      `gallery/${uuidv4()}-${newItem.imageFile.name}`
    );
    await uploadBytes(imageRef, newItem.imageFile);
    const imageUrl = await getDownloadURL(imageRef);

    // Add to Firestore
    const galleryRef = collection(db, "gallery");
    await addDoc(galleryRef, {
      title: newItem.title,
      imageUrl,
      category: newItem.category,
      date: newItem.date || new Date().toISOString(),
    });

    setNewItem({ title: "", imageFile: null, category: "", date: "" });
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
        type="file"
        accept="image/*"
        onChange={(e) =>
          setNewItem({ ...newItem, imageFile: e.target.files[0] })
        }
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
                    value={editingItem.date?.split("T")[0] || ""}
                    onChange={(e) =>
                      setEditingItem({ ...editingItem, date: e.target.value })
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
                        : "No Date"}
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

      <h2>📬 Messages from Clients</h2>
      {messages.length === 0 ? (
        <p>No messages yet.</p>
      ) : (
        <ul style={{ listStyle: "none", padding: 0 }}>
          {messages.map((msg) => (
            <li
              key={msg.id}
              style={{
                border: "1px solid #aaa",
                marginBottom: "1rem",
                padding: "1rem",
              }}
            >
              <p>
                <strong>{msg.name}</strong> ({msg.email})
              </p>
              <p>{msg.message}</p>
              <p style={{ fontSize: "0.8rem", color: "#555" }}>
                Sent: {new Date(msg.dateSent).toLocaleString()}
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default AdminPanel;
