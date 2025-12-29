const http = require("node:http");
const path = require("node:path");
const fs = require("node:fs");
const {
  handleGetAllUsers,
  handleGetUserById,
  handleAddNewUser,
  handleDeleteUser,
  handlePatchUser,
} = require("./helpers");

const usersFilePath = path.resolve("./user.json");

const server = http.createServer((req, res) => {
  const { method, url } = req;

  if (method === "POST" && url === "/users") {
    handleAddNewUser(fs, res,req, usersFilePath);
  } else if (method === "GET" && url === "/users") {
    handleGetAllUsers(fs, res, usersFilePath);
  } else if (method === "GET" && url.startsWith("/users/")) {
    handleGetUserById(res, url, fs, usersFilePath);
  } else if (method === "DELETE" && url.startsWith("/users/")) {
    handleDeleteUser(res, url, fs, usersFilePath);
  } else if (method === "PATCH" && url.startsWith("/users/")) {
    handlePatchUser(req, res, url, fs, usersFilePath);
  } else {
    res.writeHead(404, { "content-type": "application/json" });
    res.end(JSON.stringify({ message: "Route not found!" }));
  }
});

server.listen(3000, () => {
  console.log("Server is running on port 3000");
});
