import { useNavigate } from "react-router-dom";

function Navbar({ setIsAuth }) {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("auth");
    setIsAuth(false);
    navigate("/login");
  };

  return (
    <div style={{ display: "flex", justifyContent: "space-between" }}>
      <h3>Fleet Admin</h3>
      <button onClick={logout}>Logout</button>
    </div>
  );
}

export default Navbar;
