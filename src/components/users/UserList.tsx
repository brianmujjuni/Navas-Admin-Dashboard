import { Badge, Button, Card, Form, Image, Row, Table } from "react-bootstrap";
import { blockAccount, getInitials } from "../../services/UserService";
import UserListSkeleton from "./UserListSkeleton";
import { useMemo, useState } from "react";
import UserDetails from "./UserDetails";
import { toast } from "react-toastify";
import Swal from "sweetalert2";

interface User {
  account_uid: string;
  avatar?: string;
  account_name: string;
  username: string;
  email: string;
  account_role: string;
  account_type: string;
  access_status: "active" | "Inactive" | "Pending" | "Suspended" | "locked";
  account_creator: string;
  date_created: string;
}
const actions = ["active", "locked"];

interface UserListProps {
  users: User[];

  loading?: boolean;
  onUserClick?: (user: User) => void;
}

export default function UserList({ users, loading }: UserListProps) {
  const [modalShow, setModalShow] = useState(false);
  const [currentUserId, setCurrentUserId] = useState<string | null>(null); // Track which user is being edited
  const [isBlocking, setIsBlocking] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const ITEMS_PER_PAGE = 10;

  if (loading) {
    return <UserListSkeleton />;
  }


  // // Search functionality
  // const filterUsers = useMemo(() => {
  //   return users.filter((r) =>
  //     r.username.toLowerCase().includes(searchQuery.toLowerCase())
  //   );
  // }, [users, searchQuery]);

  // //handle pagination
  // const totalPages = Math.ceil(filterUsers.length / ITEMS_PER_PAGE);
  // const paginatedUsers = filterUsers.slice(
  //   (currentPage - 1) * ITEMS_PER_PAGE,
  //   currentPage * ITEMS_PER_PAGE
  // );

  const handleEditClick = (userId: string) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#fcba03",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes",
    }).then(async (result) => {
      if (result.isConfirmed) {
        setCurrentUserId(userId);
        setModalShow(true);
      }
      setIsBlocking(false);
    });
  };

  const blockUser = async (userId: any, action: string) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#fcba03",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes",
    }).then(async (result) => {
      if (result.isConfirmed) {
        Swal.fire({
          title: "Success!",
          text: "Action has passed.",
          icon: "success",
        });
        setIsBlocking(true);
        try {
          const res = await blockAccount(userId, action);
          if (res) {
            toast("Successfully blocked or unlocked user", {
              type: "success",
              position: "top-right",
              autoClose: 2000,
              hideProgressBar: false,
              closeOnClick: true,
              pauseOnHover: true,
              draggable: true,
            });
          }
        } catch (error) {}
      }
      setIsBlocking(false);
    });
  };

  return (
    <>
    {/* <Form.Control
        type="text"
        placeholder="Search by username..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        className="mb-3"
      /> */}

  
    <Card className="shadow-lg rounded-md ">
      
      <Card.Body>
        <Row className="mt-4">
          <Table striped bordered hover responsive>
            <thead>
              <tr>
                <th>Avatar</th>
                <th>Full Name</th>
                <th>Username</th>
                <th>Email</th>
                <th>Role</th>
                <th>Account Type</th>
                <th>Access Status</th>
                <th>Account Creator</th>
                <th>Date Created</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.account_uid}>
                  <td>
                    {user.avatar ? (
                      <Image
                        src={user.avatar}
                        roundedCircle
                        width={50}
                        height={50}
                        alt={`${user.account_name}'s avatar`}
                        className="d-inline-block"
                      />
                    ) : (
                      <div
                        className="d-inline-flex align-items-center justify-content-center rounded-circle  text-white"
                        style={{ width: 50, height: 50, background: "#4b98a0" }}
                      >
                        {getInitials(user.account_name)}
                      </div>
                    )}
                  </td>

                  <td>{user.account_name}</td>
                  <td>{user.username}</td>
                  <td>{user.email}</td>
                  <td>{user.account_role}</td>
                  <td>{user.account_type}</td>
                  <td>
                    <Badge
                      bg={
                        user.access_status === "active"
                          ? "success"
                          : "secondary"
                      }
                    >
                      {user.access_status}
                    </Badge>
                  </td>
                  <td>{user.account_creator}</td>

                  <td>{user.date_created}</td>
                  <td>
                    <div className="d-flex gap-2">
                      <button
                        className="btn btn-sm btn-outline-primary"
                        onClick={() => handleEditClick(user.account_uid)}
                      >
                        Edit
                      </button>
                      {currentUserId && (
                        <UserDetails
                          show={modalShow}
                          userId={currentUserId}
                          onHide={() => {
                            setModalShow(false);
                            setCurrentUserId(null);
                          }}
                        />
                      )}
                      {user.access_status === "active" ? (
                        <button
                          className="btn btn-sm btn-outline-primary"
                          onClick={() =>
                            blockUser(user.account_uid, actions[1])
                          }
                        >
                          {isBlocking ? "Blocking..." : "Block"}
                        </button>
                      ) : (
                        <button
                          className="btn btn-sm btn-outline-primary"
                          onClick={() =>
                            blockUser(user.account_uid, actions[0])
                          }
                        >
                          {isBlocking ? "Unlocking..." : "Unblock"}
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
          {/* {users.length > 0 && (
            <div className="d-flex justify-content-between align-items-center m-3 shadow-sm p-2 bg-light">
              <span>
                Page {currentPage} of {totalPages}
              </span>
              <div>
                <Button
                  variant="primary"
                  size="sm"
                  disabled={currentPage === 1}
                  onClick={() =>
                    setCurrentPage((prev) => Math.max(prev - 1, 1))
                  }
                >
                  Previous
                </Button>{" "}
                <Button
                  variant="primary"
                  size="sm"
                  disabled={currentPage === totalPages}
                  onClick={() =>
                    setCurrentPage((prev) => Math.min(prev + 1, totalPages))
                  }
                >
                  Next
                </Button>
              </div>
            </div>
          )} */}
        </Row>
      </Card.Body>
    </Card>
    </>
  );
}
