import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../api/axiosApi";

export default function MenuEdit() {
  const { id } = useParams();
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const role = localStorage.getItem("role");

  useEffect(() => {
    let cancelled = false;
    api
      .get(`/Menus/${id}`)
      .then((res) => {
        if (!cancelled) {
          setName(res.data.name);
          setPrice(res.data.price);
        }
      })
      .catch((err) => console.error(err))
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [id]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      if (role !== "Admin") {
        alert("Only Admin user can edit");
        return;
      }

      await api.put(`/Menus/${id}`, { name, price: parseFloat(price) });
      navigate("/menu");
    } catch (err) {
      alert("Error updating");
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <h2>Modify Menu</h2>
      <form onSubmit={handleUpdate}>
        <input
          value={name}
          placeholder="Menu"
          onChange={(e) => setName(e.target.value)}
        />
        <input
          value={price}
          placeholder="Price"
          onChange={(e) => setPrice(e.target.value)}
        />
        <button type="submit">Update</button>
      </form>
    </div>
  );
}
