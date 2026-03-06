import { useNavigate } from "react-router-dom";

function Register() {

  const navigate = useNavigate();

  return (
    <div className="mobile-container">

      <h2>
        Create your <br/> PopX account
      </h2>

      <div className="input-group">
        <label>Full Name*</label>
        <input placeholder="Marry Doe" />
      </div>

      <div className="input-group">
        <label>Phone number*</label>
        <input placeholder="9876543210" />
      </div>

      <div className="input-group">
        <label>Email address*</label>
        <input placeholder="marry@example.com" />
      </div>

      <div className="input-group">
        <label>Password*</label>
        <input type="password" />
      </div>

      <div className="input-group">
        <label>Company name</label>
        <input placeholder="Company name" />
      </div>

      <p style={{marginTop:"10px"}}>
        Are you an Agency?*
      </p>

      <div className="radio-group">

        <label>
          <input type="radio" name="agency" /> Yes
        </label>

        <label>
          <input type="radio" name="agency" /> No
        </label>

      </div>

      <button
        className="primary-btn"
        onClick={() => navigate("/account")}
      >
        Create Account
      </button>

    </div>
  );
}

export default Register;