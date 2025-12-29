export function handleGetAllUsers(fs, res, usersFilePath) {
  fs.readFile(usersFilePath, "utf-8", (err, data) => {
    if (err) {
      res.writeHead(500, { "content-type": "application/json" });
      return res.end(JSON.stringify({ message: "Error reading users file" }));
    }

    let users = [];

    if (data) {
      try {
        users = JSON.parse(data);
      } catch {
        users = [];
      }
    }

    res.writeHead(200, { "content-type": "application/json" });
    res.end(JSON.stringify(users));
  });
}

export function handleAddNewUser(fs, res, req, usersFilePath) {
  let body = "";

  req.on("data", (chunk) => {
    body += chunk;
  });

  req.on("end", () => {
    let newUser;

    try {
      newUser = JSON.parse(body);
    } catch {
      res.writeHead(400, { "content-type": "application/json" });
      return res.end(JSON.stringify({ message: "Invalid JSON" }));
    }

    fs.readFile(usersFilePath, "utf-8", (err, data) => {
      let users = [];

      if (!err && data) {
        try {
          users = JSON.parse(data);
        } catch {
          users = [];
        }
      }

      const isUserExist = users.find((user) => user.email === newUser.email);

      if (isUserExist) {
        res.writeHead(409, { "content-type": "application/json" });
        return res.end(JSON.stringify({ message: "User already exists!" }));
      }

      const id = users.length ? users[users.length - 1].id + 1 : 1;

      const userToSave = { id, ...newUser };
      users.push(userToSave);

      fs.writeFile(usersFilePath, JSON.stringify(users, null, 2), (err) => {
        if (err) {
          res.writeHead(500, {
            "content-type": "application/json",
          });
          return res.end(JSON.stringify({ message: "Cannot save user!" }));
        }

        res.writeHead(201, {
          "content-type": "application/json",
        });
        res.end(
          JSON.stringify({
            message: "User added successfully!",
            user: userToSave,
          })
        );
      });
    });
  });
}

export function handleGetUserById(res, url, fs, usersFilePath) {
  const userId = Number(url.split("/")[2]);
  fs.readFile(usersFilePath, "utf-8", (err, data) => {
    if (err) {
      res.writeHead(500, { "content-type": "application/json" });
      return res.end(JSON.stringify({ message: "Error reading users file" }));
    }

    let users = [];

    if (data) {
      try {
        users = JSON.parse(data);
      } catch {
        users = [];
      }
    }

    const user = users.find((u) => u.id === userId);
    if (!user) {
      res.writeHead(404, { "content-type": "application/json" });
      return res.end(JSON.stringify({ message: "User not found!!" }));
    }
    res.writeHead(200, { "content-type": "application/json" });
    res.end(JSON.stringify({ message: "User found", user }));
  });
}

export function handleDeleteUser(res, url, fs, usersFilePath) {
  const userId = Number(url.split("/")[2]);

  fs.readFile(usersFilePath, "utf-8", (err, data) => {
    if (err) {
      res.writeHead(500, { "content-type": "application/json" });
      return res.end(JSON.stringify({ message: "Error reading users file" }));
    }

    let users = [];

    if (data) {
      try {
        users = JSON.parse(data);
      } catch {
        users = [];
      }
    }

    const user = users.find((u) => u.id === userId);

    if (!user) {
      res.writeHead(404, { "content-type": "application/json" });
      return res.end(JSON.stringify({ message: "User not found!!" }));
    }

    users = users.filter((u) => u.id !== userId);

    fs.writeFile(usersFilePath, JSON.stringify(users, null, 2), (err) => {
      if (err) {
        res.writeHead(500, { "content-type": "application/json" });
        return res.end(JSON.stringify({ message: "Error saving users file" }));
      }

      res.writeHead(200, { "content-type": "application/json" });
      res.end(JSON.stringify({ message: "User Deleted", user }));
    });
  });
}

export function handlePatchUser(req, res, url, fs, usersFilePath) {
  const userId = Number(url.split("/")[2]);

  let body = "";

  req.on("data", (chunk) => {
    body += chunk;
  });

  req.on("end", () => {
    let updatedData;

    try {
      updatedData = JSON.parse(body);
    } catch {
      res.writeHead(400, { "content-type": "application/json" });
      return res.end(JSON.stringify({ message: "Invalid JSON" }));
    }

    fs.readFile(usersFilePath, "utf-8", (err, data) => {
      if (err) {
        res.writeHead(500, { "content-type": "application/json" });
        return res.end(JSON.stringify({ message: "Error reading users file" }));
      }

      let users = [];

      if (data) {
        try {
          users = JSON.parse(data);
        } catch {
          users = [];
        }
      }

      const userIndex = users.findIndex((u) => u.id === userId);

      if (userIndex === -1) {
        res.writeHead(404, { "content-type": "application/json" });
        return res.end(JSON.stringify({ message: "User not found" }));
      }

      users[userIndex] = {
        ...users[userIndex],
        ...updatedData,
      };

      fs.writeFile(usersFilePath, JSON.stringify(users, null, 2), (err) => {
        if (err) {
          res.writeHead(500, { "content-type": "application/json" });
          return res.end(
            JSON.stringify({ message: "Error saving users file" })
          );
        }

        res.writeHead(200, { "content-type": "application/json" });
        res.end(
          JSON.stringify({
            message: "User updated successfully",
            user: users[userIndex],
          })
        );
      });
    });
  });
}
