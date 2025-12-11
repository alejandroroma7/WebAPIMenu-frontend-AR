import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axiosApi";

export default function MenuCreate() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const role = localStorage.getItem("role");

  const handleCreate = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (role !== "Admin") {
        alert("Only Admin user can create");
        return;
      }

      await api.post("/Menus", { name, price: parseFloat(price) });
      navigate("/menu");
    } catch (err) {
      alert("Error creating menu");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>Add Menu</h2>
      <form onSubmit={handleCreate}>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Name"
        />

        <input
          value={price}
          placeholder="Price"
          onChange={(e) => setPrice(e.target.value)}
        /><br/>

        <button type="submit" disabled={loading}>
          {loading ? "Creating..." : "Create"}
        </button>
      </form>
    </div>
  );
}
