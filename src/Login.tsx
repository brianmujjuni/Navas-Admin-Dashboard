import { useState } from "react";
import axios from "axios";
import AuthLogo from "./assets/images/narvafleet.png";
import AuthBG from "./assets/images/abstractbg4.jpg";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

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
        "https://centinel-xl.santripe.com/users/auth",
        authPayload
      );
      if (authResponse.data.status === "success") {
        const accountId = authResponse.data.data.account_uid;
        const accountParent = authResponse.data.data.account_root;

        try {
          const detailsResponse = await axios.get(
            `https://centinel-xl.santripe.com/users/${accountId}/details`
          );

          if (detailsResponse.data.status === "success") {
            const { account_type: level, account_role: role } =
              detailsResponse.data.data;

            document.cookie = `_stl_ggl_lvx=${level}; path=/;`;
            document.cookie = `_usr_navlink=${role}; path=/;`;
            document.cookie = `_usr_ttylink=${level}; path=/;`;

            window.location.href = "dashboard";
          } else {
            alert("A component has exited. Please try again.");
          }
        } catch {
          alert("Error fetching account details. Please try again.");
        }

        document.cookie = `_stl_ggl_ctc=${accountId}; path=/;`;
        document.cookie = `_stl_ggl_ctp=${accountParent}; path=/;`;
      } else {
        setError("Something failed. Please try again.");
      }
    } catch (err) {
      if (axios.isAxiosError(err)) {
        setError(
          err.response?.data.message || "An error occurred. Please try again."
        );
      } else {
        setError("Network error. Please try again.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="nk-app-root">
      <div className="nk-main">
        <div className="nk-wrap nk-wrap-nosidebar">
          <div className="nk-content">
            <div className="nk-split nk-split-page nk-split-lg">
              <div className="nk-split-content nk-block-area nk-block-area-column nk-auth-container bg-white">
                <div className="nk-block nk-block-middle nk-auth-body">
                  <div className="brand-logo pb-5">
                    <a href="/" className="logo-link">
                      <img
                        className="logo-light logo-img logo-img-lg"
                        src={AuthLogo}
                        alt="logo"
                      />
                      <img
                        className="logo-light logo-img logo-img-lg"
                        src={AuthLogo}
                        alt="logo"
                      />
                      <img
                        className="logo-dark logo-img logo-img-lg"
                        src={AuthLogo}
                        alt="logo-dark"
                      />
                    </a>
                  </div>
                  <div className="nk-block-head">
                    <h5 className="nk-block-title">Sign-In to Narvas-System</h5>
                    <p>
                      Access the Fleet panel using your username and password.
                    </p>
                  </div>
                  <form onSubmit={handleSubmit} autoComplete="off">
                    <div className="form-group">
                      <label htmlFor="email-address">Account Username</label>
                      <input
                        type="text"
                        id="email-address"
                        className="form-control form-control-lg"
                        placeholder="Enter your username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="password">Password</label>
                      <input
                        type="password"
                        id="password"
                        className="form-control form-control-lg"
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                      />
                    </div>
                    <button
                      type="submit"
                      className="btn btn-lg btn-primary btn-block"
                      disabled={isLoading}
                    >
                      {isLoading ? "Loading..." : "Sign in"}
                    </button>
                    {error && <p className="text-danger mt-3">{error}</p>}
                  </form>
                  <div className="form-note-s2 pt-4">
                    Are you having feature suggestions?{" "}
                    <a href="mailto:help@3dservices.co.ug">Contact Support</a>
                  </div>
                  <div className="text-center pt-4 pb-3">
                    <h6 className="overline-title overline-title-sap">
                      <span>OR</span>
                    </h6>
                  </div>
                  <ul className="nav justify-center gx-4">
                    <li className="nav-item">
                      <a href="#" className="link-primary">
                        AppleID
                      </a>
                    </li>
                    <li className="nav-item">
                      <a href="#" className="link-primary">
                        Google
                      </a>
                    </li>
                  </ul>
                </div>
                <div className="nk-auth-footer">
                  <p className="mt-3">
                    &copy; {new Date().getFullYear()} 3D SERVICES LIMITED
                    LIMITED. All Rights Reserved.
                  </p>
                </div>
              </div>
              <div
                className="nk-split-content nk-split-stretch bg-abstrac"
                style={{
                  backgroundImage: `linear-gradient(
                        to right,
                        #222736 calc(60% - 150px), 
                        #2d3645 calc(60% - 150px), 
                        #2d3645 60%,                
                        #384557 60%,                
                        #384557 calc(60% + 150px),
                        #475c6b calc(60% + 150px),  
                    rgb(43, 53, 60) 100%
                        )`,
                }}
              ></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
