import { Badge, Button, Card, Form, Image, Row, Table, Pagination } from "react-bootstrap";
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
  const [currentUserId, setCurrentUserId] = useState<string | null>(null);
  const [blockingUsers, setBlockingUsers] = useState<Set<string>>(new Set());
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const ITEMS_PER_PAGE = 10;

  // Search functionality
  const filterUsers = useMemo(() => {
    const lowerQuery = searchQuery.toLowerCase();
    return users.filter(
      (user) =>
        user.username.toLowerCase().includes(lowerQuery) ||
        user.account_name.toLowerCase().includes(lowerQuery) ||
        user.email.toLowerCase().includes(lowerQuery)
    );
  }, [users, searchQuery]);

  // Handle pagination
  const totalPages = Math.ceil(filterUsers.length / ITEMS_PER_PAGE);
  const paginatedUsers = filterUsers.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  // Early return for loading state
  if (loading) {
    return <UserListSkeleton />;
  }

  const handleEditClick = (userId: string) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#fcba03",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes",
    }).then((result) => {
      if (result.isConfirmed) {
        setCurrentUserId(userId);
        setModalShow(true);
      }
    });
  };

  const blockUser = async (userId: string, action: string) => {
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
        setBlockingUsers((prev) => new Set(prev).add(userId));
        try {
          const res = await blockAccount(userId, action);
          if (res) {
            Swal.fire({
              title: "Success!",
              text: `User successfully ${action === "active" ? "unblocked" : "blocked"}.`,
              icon: "success",
            });
            toast(`Successfully ${action === "active" ? "unblocked" : "blocked"} user`, {
              type: "success",
              position: "top-right",
              autoClose: 2000,
              hideProgressBar: false,
              closeOnClick: true,
              pauseOnHover: true,
              draggable: true,
            });
          }
        } catch (error) {
          Swal.fire({
            title: "Error!",
            text: "Failed to perform action. Please try again.",
            icon: "error",
          });
          toast.error("Failed to perform action");
        } finally {
          setBlockingUsers((prev) => {
            const newSet = new Set(prev);
            newSet.delete(userId);
            return newSet;
          });
        }
      }
    });
  };

  const getStatusColor = (status: User["access_status"]) => {
    switch (status) {
      case "active":
        return "success";
      case "Inactive":
        return "secondary";
      case "Pending":
        return "warning";
      case "Suspended":
        return "danger";
      case "locked":
        return "dark";
      default:
        return "secondary";
    }
  };

  // Pagination handler
  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  // Generate pagination items
  const renderPaginationItems = () => {
    const items = [];
    const maxPagesToShow = 5; // Show up to 5 page numbers
    let startPage = Math.max(1, currentPage - Math.floor(maxPagesToShow / 2));
    let endPage = Math.min(totalPages, startPage + maxPagesToShow - 1);

    // Adjust startPage if endPage reaches totalPages
    if (endPage === totalPages) {
      startPage = Math.max(1, totalPages - maxPagesToShow + 1);
    }

    for (let page = startPage; page <= endPage; page++) {
      items.push(
        <Pagination.Item
          key={page}
          active={page === currentPage}
          onClick={() => handlePageChange(page)}
          aria-label={`Go to page ${page}`}
        >
          {page}
        </Pagination.Item>
      );
    }

    return items;
  };

  return (
    <>
      <Form.Control
        type="text"
        placeholder="Search by username, name, or email..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        className="mb-3"
      />
      

      <Card className="shadow-lg rounded-md">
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
                {paginatedUsers.map((user) => (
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
                          className="d-inline-flex align-items-center justify-content-center rounded-circle text-white"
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
                      <Badge bg={getStatusColor(user.access_status)}>
                        {user.access_status}
                      </Badge>
                    </td>
                    <td>{user.account_creator}</td>
                    <td>{user.date_created}</td>
                    <td>
                      <div className="d-flex gap-2">
                        <Button
                          variant="outline-primary"
                          size="sm"
                          onClick={() => handleEditClick(user.account_uid)}
                          aria-label={`Edit user ${user.account_name}`}
                        >
                          Edit
                        </Button>
                        <Button
                          variant="outline-primary"
                          size="sm"
                          disabled={blockingUsers.has(user.account_uid)}
                          onClick={() =>
                            blockUser(
                              user.account_uid,
                              user.access_status === "active" ? actions[1] : actions[0]
                            )
                          }
                          aria-label={
                            user.access_status === "active"
                              ? `Block user ${user.account_name}`
                              : `Unblock user ${user.account_name}`
                          }
                        >
                          {blockingUsers.has(user.account_uid)
                            ? user.access_status === "active"
                              ? "Blocking..."
                              : "Unlocking..."
                            : user.access_status === "active"
                            ? "Block"
                            : "Unblock"}
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>

            {filterUsers.length > 0 && totalPages > 1 && (
              <div className="d-flex justify-content-center align-items-center mt-3">
                <Pagination className="mb-0">
                  <Pagination.Prev
                    disabled={currentPage === 1}
                    onClick={() => handlePageChange(currentPage - 1)}
                    aria-label="Previous page"
                  />
                  {renderPaginationItems()}
                  <Pagination.Next
                    disabled={currentPage === totalPages}
                    onClick={() => handlePageChange(currentPage + 1)}
                    aria-label="Next page"
                  />
                </Pagination>
              </div>
            )}
          </Row>
        </Card.Body>
      </Card>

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
    </>
  );
}