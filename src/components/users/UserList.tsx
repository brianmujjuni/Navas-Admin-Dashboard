import React, { useState } from "react";
import { Badge, Card, Image, Row, Table } from "react-bootstrap";
import { blockAccount, getInitials } from "../../services/UserService";
import UserListSkeleton from "./UserListSkeleton";
import { RiFileExcel2Line } from "react-icons/ri";
import { FaFileCsv, FaFileExport, FaFilePdf } from "react-icons/fa6";
import { Button, ListGroup } from "react-bootstrap";
interface User {
  account_uid: string;
  avatar?: string;
  account_name: string;
  username: string;
  account_role: string;
  account_type: string;
  access_status: "active" | "Inactive" | "Pending" | "Suspended";
  account_creator: string;
  date_created: string;
}

interface UserListProps {
  users: User[];

  loading?: boolean;
  onUserClick?: (user: User) => void;
}

export default function UserList({
  users,
  loading,
  onUserClick,
}: UserListProps) {
  if (loading) {
    return <UserListSkeleton />;
  }
  const blockUser = async (userId: any) => {
    try {
      const res = await blockAccount(userId);
      if (res) {
      }
    } catch (error) {}
  };
  return (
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
                        className="d-inline-flex align-items-center justify-content-center rounded-circle bg-secondary text-white"
                        style={{ width: 50, height: 50 }}
                      >
                        {getInitials(user.account_name)}
                      </div>
                    )}
                  </td>
                  <td>{user.account_name}</td>
                  <td>{user.username}</td>
                  <td>{user.account_role}</td>
                  <td>{user.account_type}</td>
                  <td>{user.access_status}</td>
                  <td>{user.account_creator}</td>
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
                  <td>{user.date_created}</td>
                  <td>
                    {/* Placeholder for action buttons */}
                    <div className="d-flex gap-2">
                      <button
                        className="btn btn-sm btn-outline-primary"
                        onClick={(e) => {
                          console.log(user.account_uid);
                        }}
                      >
                        Edit
                      </button>
                      {user.access_status === "active" ? (
                        <button
                          className="btn btn-sm btn-outline-primary"
                          onClick={() => blockAccount(user.account_uid)}
                        >
                          Block
                        </button>
                      ) : (
                        <button
                          className="btn btn-sm btn-outline-primary"
                          onClick={() => blockAccount(user.account_uid)}
                        >
                          Unlock
                        </button>
                      )}
                      
                      <button
                        className="btn btn-sm btn-outline-primary"
                        onClick={(e) => {}}
                      >
                        Edit
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Row>
      </Card.Body>
    </Card>
  );
}
