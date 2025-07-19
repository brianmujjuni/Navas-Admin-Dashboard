import { Dropdown, Image } from "react-bootstrap";
import Cookies from "js-cookie";
import { useNavigate } from "react-router-dom";
import {
  FaChevronDown,
  FaUserCog,
  FaCog,
  FaLifeRing,
  FaLock,
  FaSignOutAlt,
} from "react-icons/fa";
import UserAvatar from "./assets/images/user-avatar.png";
import { getCookie } from "./services/UserService";


function TopUserAccount() {
const navigate = useNavigate();


  const handleLogout = () => {
    Cookies.remove("_stl_ggl_ctc");
    Cookies.remove("_stl_ggl_ctp");
    Cookies.remove("_stl_ggl_lvx");
    Cookies.remove("_usr_ttylink");
    Cookies.remove("_usr_navlink");

    // Clear localStorage/sessionStorage if needed
    localStorage.clear();
    sessionStorage.clear();
    // Redirect or update auth state
    navigate("/");
  };
  return (
    <div className="topbar-item shadow-sm rounded-sm ">
      <Dropdown>
        <Dropdown.Toggle
          variant="link"
          id="user-dropdown"
          className="topbar-link drop-arrow-none px-2 d-flex align-items-center text-decoration-none "
        >
          <Image
            src={UserAvatar}
            width={50}
            roundedCircle
            className="me-lg-2 "
            alt="User avatar"
          />
          <span className="d-lg-flex flex-column gap-1 d-none">
            {/* <h5 className="my-0">{getCookie("_stl_ggl_ctp")}</h5> */}
            <h6 className="my-0 fw-normal">{getCookie("_usr_navlink")}</h6>
          </span>
          <FaChevronDown className="d-none d-lg-block align-middle ms-2" />
        </Dropdown.Toggle>

        <Dropdown.Menu align="end" className="dropdown-menu-end">
          <Dropdown.Header className="noti-title">
            <h6 className="text-overflow m-0">Actions</h6>
          </Dropdown.Header>

          {/* <Dropdown.Item href="#">
            <FaUserCog className="me-1 fs-17 align-middle" />
            <span className="align-middle">My Account</span>
          </Dropdown.Item> */}

          {/* <Dropdown.Item href="#">
            <FaCog className="me-1 fs-17 align-middle" />
            <span className="align-middle">Settings</span>
          </Dropdown.Item> */}

          {/* <Dropdown.Item href="#">
            <FaLifeRing className="me-1 fs-17 align-middle" />
            <span className="align-middle">Support</span>
          </Dropdown.Item>

          <Dropdown.Divider /> */}

          {/* <Dropdown.Item href="#">
            <FaLock className="me-1 fs-17 align-middle" />
            <span className="align-middle">Lock Screen</span>
          </Dropdown.Item> */}

          <Dropdown.Item
            href="#"
            className="active fw-semibold text-danger"
            onClick={() => handleLogout()}
          >
            <FaSignOutAlt className="me-1 fs-17 align-middle" />
            <span className="align-middle">Sign Out</span>
          </Dropdown.Item>
        </Dropdown.Menu>
      </Dropdown>
    </div>
  );
}

export default TopUserAccount;
