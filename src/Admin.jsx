import { useState } from "react";
import "./Admin.css";

function Admin({ menu, setMenu, onBack }) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("Sushi Rolls");
  const [image, setImage] = useState("");

  function addProduct(e) {
    e.preventDefault();

    if (!name || !price) {
      alert("Ürün adı ve fiyatı gerekli!");
      return;
    }

    const newProduct = {
      id: Date.now(),
      name,
      description,
      price: Number(price),
      category,
      image: image || "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=700",
    };

    setMenu([...menu, newProduct]);

    setName("");
    setDescription("");
    setPrice("");
    setImage("");

    alert("Ürün eklendi!");
  }

  function deleteProduct(id) {
    if (window.confirm("Bu ürünü silmek istiyor musun?")) {
      setMenu(menu.filter((item) => item.id !== id));
    }
  }

  function changePrice(id, newPrice) {
    setMenu(menu.map((item) =>
      item.id === id ? { ...item, price: Number(newPrice) } : item
    ));
  }

  return (
    <div className="admin-page">
      <header className="admin-header">
        <h1>SUSHI<span>-YA</span> ADMIN</h1>
        <button onClick={onBack}>Menüye dön</button>
      </header>

      <main className="admin-content">
        <h2>Ürün Yönetimi</h2>

        <form className="admin-form" onSubmit={addProduct}>
          <h3>Yeni ürün ekle</h3>

          <input
            placeholder="Ürün adı"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            placeholder="Ürün açıklaması"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <input
            type="number"
            placeholder="Fiyat (₺)"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />

        <select value={category} onChange={(e) => setCategory(e.target.value)}>
  <option>Sushi Rolls</option>
  <option>Setler</option>
  <option>Noodle</option>
  <option>Sıcak Ürünler</option>
  <option>İçecekler</option>
  <option>Soslar</option>
</select>

          <input
  type="file"
  accept="image/*"
  onChange={(e) => {
    const file = e.target.files[0];

    if (!file) return;

    if (file.size > 1024 * 1024) {
      alert("Fotoğraf boyutu 1 MB'dan küçük olmalı!");
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      setImage(reader.result);
    };

    reader.readAsDataURL(file);
  }}
/>
{image && (
  <div style={{ margin: "15px 0" }}>
    <p>Fotoğraf önizleme:</p>
    <img
      src={image}
      alt="Ürün fotoğrafı"
      style={{
        width: "150px",
        height: "120px",
        objectFit: "cover",
        borderRadius: "10px"
      }}
    />
  </div>
)}

          <button type="submit">+ Ürün ekle</button>
        </form>

        <h3 className="product-title">Mevcut ürünler ({menu.length})</h3>

        {menu.map((item) => (
          <div className="admin-product" key={item.id}>
            <img src={item.image} alt={item.name} />

            <div className="admin-product-info">
              <strong>{item.name}</strong>
              <small>{item.category}</small>

              <input
                type="number"
                value={item.price}
                onChange={(e) => changePrice(item.id, e.target.value)}
              />
            </div>

            <button
              className="delete-button"
              onClick={() => deleteProduct(item.id)}
            >
              Sil
            </button>
          </div>
        ))}
      </main>
    </div>
  );
}

export default Admin;