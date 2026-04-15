import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Login from "../components/Auth/Login";

const LoginPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = (username, password) => {
    // Hələlik test üçün sadə yoxlama
    // Sonra backend ilə əvəz edəcəyik
    const testUsers = [
      {
        id: 1,
        username: "Tural",
        password: "123",
        role: "Rəhbər",
        name: "Tural Vəlizadə",
      },
      {
        id: 2,
        username: "Vüsal",
        password: "123",
        role: "Müavin",
        name: "Vüsal Seyidli",
      },
      {
        id: 3,
        username: "emekdas",
        password: "123",
        role: "Əməkdaş",
        name: "Fərman Axundov",
      },
    ];

    const foundUser = testUsers.find(
      (u) => u.username === username && u.password === password,
    );

    if (foundUser) {
      login(foundUser);
      navigate("/dashboard");
    } else {
      alert("Login və ya parol yanlışdır");
    }
  };

  return (
    <div className="page">
      <Login onLogin={handleLogin} />
    </div>
  );
};

export default LoginPage;
