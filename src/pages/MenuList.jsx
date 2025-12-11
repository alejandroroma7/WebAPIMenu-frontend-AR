import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axiosApi";

export default function MenuList() {
  const [menus, setMenus] = useState([]);
  const [loading, setLoading] = useState(true);
  const role = localStorage.getItem("role");

  useEffect(() => {
    let cancelled = false;
    api
      .get("/Menus")
      .then((res) => {
        if (!cancelled) setMenus(res.data);
      })
      .catch((err) => console.error(err))
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const handleDelete = async (id) => {
    if (role !== "Admin") {
      alert("Only Admin user can delete");
      return;
    }

    if (!confirm("Remove this menu?")) return;
    await api.delete(`/Menus/${id}`);
    setMenus((prev) => prev.filter((m) => m.id !== id));
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="container">
      <h2>Restaurant Menu</h2>
      <table border="1" cellPadding="6">
        <thead>
          <tr>
            <th>ID</th>
            <th>Menu</th>
            <th>Price</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {menus.map((item) => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.name}</td>
              <td>${item.price}</td>
              <td>
                  <>
                    <Link to={`/menu/edit/${item.id}`}>
                      <button>Edit Menu</button>
                    </Link>
                    {" | "}
                    <button onClick={() => handleDelete(item.id)}>
                      Delete Menu
                    </button>
                  </>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <br />
      <div className="createButton">
        <Link to="/menu/create">
          <button>Add new menu</button>
        </Link>
      </div>
    </div>
  );
}
