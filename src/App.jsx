import { useState } from "react";
import "./App.css";
import Admin from "./Admin";
const initialMenu = [
  {
    id: 1,
    category: "Sushi Rolls",
    name: "Philadelphia Roll",
    description: "Salmon, cream cheese, cucumber",
    price: 420,
    image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=700",
  },
  {
    id: 2,
    category: "Sushi Rolls",
    name: "California Roll",
    description: "Crab, avocado, cucumber",
    price: 380,
    image: "https://images.unsplash.com/photo-1553621042-f6e147245754?w=700",
  },
];

const categories = [
  "All",
  "Sushi Rolls",
  "Setler",
  "Noodle",
  "Sıcak Ürünler",
  "İçecekler",
  "Soslar"
];

function App() {
const [menu, setMenu] = useState(() => {
  const saved = localStorage.getItem("sushiya-menu");
  return saved ? JSON.parse(saved) : initialMenu;
});

const [category, setCategory] = useState("All");
const [language, setLanguage] = useState("TR");

const [isAdmin, setIsAdmin] = useState(false);
const [isLoggedIn, setIsLoggedIn] = useState(false);
const [adminPassword, setAdminPassword] = useState("");

function loginAdmin() {
  if (adminPassword === "Merve2002Furkan") {
    setIsLoggedIn(true);
    setIsAdmin(true);
    setAdminPassword("");
    window.history.pushState({}, "", "/admin");
  } else {
    alert("Şifre hatalı!");
  }
}

function updateMenu(newMenu) {
  setMenu(newMenu);
  localStorage.setItem("sushiya-menu", JSON.stringify(newMenu));
}

if (isAdmin && isLoggedIn) {
  return (
    <Admin
      menu={menu}
      setMenu={updateMenu}
      onBack={() => {
        window.history.pushState({}, "", "/");
        setIsAdmin(false);
        setIsLoggedIn(false);
      }}
    />
  );
}

if (isAdmin && !isLoggedIn) {
  return (
    <div style={{
      minHeight: "100vh",
      background: "#111",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      padding: "20px"
    }}>
      <div style={{
        background: "#222",
        padding: "35px",
        borderRadius: "15px",
        width: "100%",
        maxWidth: "350px",
        textAlign: "center"
      }}>
        <h2 style={{ color: "white" }}>SUSHI-YA ADMIN</h2>
        <p style={{ color: "#aaa" }}>Şifrenizi girin</p>

        <input
          type="password"
          placeholder="Admin şifresi"
          value={adminPassword}
          onChange={(e) => setAdminPassword(e.target.value)}
          style={{
            width: "100%",
            padding: "13px",
            marginBottom: "15px",
            boxSizing: "border-box"
          }}
        />

        <button onClick={loginAdmin} style={{
          width: "100%",
          padding: "13px",
          background: "#c62828",
          color: "white",
          border: "none",
          cursor: "pointer"
        }}>
          Giriş yap
        </button>
      </div>
    </div>
  );
}

  const filteredMenu =
    category === "All"
      ? menu
      : menu.filter((item) => item.category === category);

  return (
    <div className="app">
      <header className="header">
        <div className="logo">SUSHI<span>-YA</span></div>
        <button className="language" onClick={() => setLanguage(language === "TR" ? "EN" : "TR")}>
          {language === "TR" ? "EN 🇬🇧" : "TR 🇹🇷"}
        </button><button
  className="language"
  onClick={() => {
  setIsAdmin(true);
  setIsLoggedIn(false);
  setAdminPassword("");
}}
>
  ADMIN
</button>
      </header>

      <section className="hero">
        <div className="hero-content">
          <p className="eyebrow">WELCOME TO SUSHI-YA</p>
          <h1>{language === "TR" ? "Japon Mutfağının Lezzeti" : "Taste of Japan"}</h1>
          <p className="hero-subtitle">
            {language === "TR" ? "Her lokmada özel bir deneyim." : "A special experience in every bite."}
          </p>
          <div className="red-line"></div>
        </div>
      </section>

      <main className="menu-section">
        <div className="section-heading">
          <p className="eyebrow">OUR MENU</p>
          <h2>{language === "TR" ? "Menümüz" : "Our Menu"}</h2>
        </div>

        <div className="categories">
  {categories.map((item) => (
    <button
      key={item}
      className={category === item ? "category active" : "category"}
      onClick={() => setCategory(item)}
    >
      {item === "All" ? (language === "TR" ? "Hepsi" : "All") : item}
    </button>
  ))}
</div>

        <div className="menu-grid">
          {filteredMenu.map((item) => (
            <article className="food-card" key={item.id}>
              <img src={item.image} alt={item.name} />
              <div className="food-info">
                <h3>{item.name}</h3>
                <p>{item.description}</p>
                <div className="food-bottom">
                  <span className="price">{item.price} ₺</span>
                  <span className="food-label">SUSHI-YA</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </main>

      <footer>
        <div className="logo">SUSHI<span>-YA</span></div>
        <p>Japanese Taste · Istanbul</p>
      </footer>
    </div>
  );
}

export default App;