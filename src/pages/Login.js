import { useNavigate } from "react-router-dom";

function Login() {

  const navigate = useNavigate();

  return (
    <div className="mobile-container">

      <h2>
        Signin to your <br/> PopX account
      </h2>

      <p style={{marginBottom:"25px"}}>
        Lorem ipsum dolor sit amet,
        consectetur adipiscing elit
      </p>

      <div className="input-group">
        <label>Email Address</label>
        <input
          type="email"
          placeholder="Enter email address"
        />
      </div>

      <div className="input-group">
        <label>Password</label>
        <input
          type="password"
          placeholder="Enter password"
        />
      </div>

      <button
        className="login-btn"
        onClick={() => navigate("/account")}
      >
        Login
      </button>

    </div>
  );
}

export default Login;