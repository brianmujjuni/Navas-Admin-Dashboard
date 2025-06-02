import { useState } from "react";
import axios from "axios";
import AuthLogo from "./assets/images/narvafleet.png";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e: { preventDefault: () => void }) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    const authPayload = {
      data: {
        username,
        password,
      },
    };

    try {
      const authResponse = await axios.post(
        "https://narvas.3dservices.co.ug/users/auth",
        authPayload
      );
      if (authResponse.data.status === "success") {
        const accountId = authResponse.data.data.account_uid;
        const accountParent = authResponse.data.data.account_root;

        try {
          const detailsResponse = await axios.get(
            `https://narvas.3dservices.co.ug/users/${accountId}/details`
          );

          if (detailsResponse.data.status === "success") {
            const { account_type: level, account_role: role } =
              detailsResponse.data.data;

            document.cookie = `_stl_ggl_lvx=${level}; path=/;`;
            document.cookie = `_usr_navlink=${role}; path=/;`;
            document.cookie = `_usr_ttylink=${level}; path=/;`;
            document.cookie = `_stl_ggl_ctc=${accountId}; path=/;`;
            document.cookie = `_stl_ggl_ctp=${accountParent}; path=/;`;

            navigate("/dashboard");
          } else {
            setError("Failed to fetch account details. Please try again.");
          }
        } catch (error) {
          setError("Error fetching account details. Please try again.");
        }
      } else {
        setError("Authentication failed. Please try again.");
      }
    } catch (err) {
      if (axios.isAxiosError(err)) {
        setError(
          err.response?.data.message || "An error occurred. Please try again."
        );
        // navigate("/dashboard");
      } else {
        setError("Network error. Please try again.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <div className=" d-flex min-vh-100 justify-content-center align-items-cente">
        <div className="row g-0 justify-content-cente w-100 m-xxl-5 px-xxl-4 m-3">
          {/* Left side - Authentication Form */}
          <div className="col-xl-4 col-lg-5 col-md-6">
            <div className="card overflow-hidden text-center h-100 p-xxl-4 p-3 mb-0">
              <a href="/" className="auth-brand mb-3">
                <img
                  src={AuthLogo}
                  alt="Narvas logo"
                  height="34"
                  className=""
                />
              </a>

              <h4 className="fw-semibold mb-2">Login to Your Account</h4>
              <p className="text-muted mb-4">
                Enter your username and password to access the system.
              </p>

              <form onSubmit={handleSubmit} className="text-start mb-3">
                <div className="mb-3">
                  <label className="form-label" htmlFor="email-address">
                    Account Username
                  </label>
                  <input
                    type="text"
                    id="email-address"
                    className="form-control"
                    placeholder="Enter your username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label" htmlFor="password">
                    Password
                  </label>
                  <input
                    type="password"
                    id="password"
                    className="form-control"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>

                {error && <p className="text-danger mt-3">{error}</p>}

                <div className="d-flex justify-content-between mb-3">
                  <div className="form-check">
                    <input
                      type="checkbox"
                      className="form-check-input"
                      id="checkbox-signin"
                    />
                    <label
                      className="form-check-label"
                      htmlFor="checkbox-signin"
                    >
                      Remember me
                    </label>
                  </div>

                  <a
                    href="auth-recoverpw.html"
                    className="text-muted border-bottom border-dashed"
                  >
                    Forgot Password
                  </a>
                </div>

                <div className="d-grid">
                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={isLoading}
                  >
                    {isLoading ? "Loading..." : "Login"}
                  </button>
                </div>
              </form>

              <p className="text-danger fs-14 mb-4">
                Don't have an account?{" "}
                <a
                  href="auth-register.html"
                  className="fw-semibold text-dark ms-1"
                >
                  Contact Us
                </a>
              </p>
              <span style={{ marginTop: "30%" }}>
                <small>
                  &copy;3D SERVICES LIMITED&trade; all Rights Reserved
                </small>
              </span>
            </div>
          </div>

          {/* Right side - Background or Image */}
          <div
            className="col-xl-7 col-lg-7 d-none d-md-block"
            style={{
              backgroundImage: `linear-gradient(
                to right,
                #222736 calc(60% - 150px),
                #222736 calc(60% - 150px),
                #222736 60%,
                #222736 60%,
                #222736 calc(60% + 150px),
                #222736 calc(60% + 150px),
                rgb(19, 25, 28) 100%
              )`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            <h2
              style={{
                color: "white",
                textAlign: "center",
                marginTop: "35%",
              }}
            >
              Narvas System
              <sup>
                <small>&trade;</small>
              </sup>{" "}
              - 3D Services
            </h2>
          </div>
        </div>
      </div>
    </>
  );
};

export default Login;
