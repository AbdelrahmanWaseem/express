/**
 * 
1. What is the Node.js Event Loop?
The Event Loop allows Node.js to handle asynchronous operations without blocking the main thread.

2. What is Libuv and What Role Does It Play in Node.js?
Libuv is a library that helps Node.js handle asynchronous operations, timers, and the Thread Pool.

3. How Does Node.js Handle Asynchronous Operations Under the Hood?
Node.js uses the Event Loop and Libuv to execute asynchronous operations in the background and handle their callbacks when they are ready.

4. What is the Difference Between the Call Stack, Event Queue, and Event Loop in Node.js?
- Call Stack: Executes JavaScript functions.
- Event Queue: Stores callbacks waiting for execution.
- Event Loop: Checks the Call Stack and moves ready callbacks for execution.

5. What is the Node.js Thread Pool and How to Set the Thread Pool Size?
The Thread Pool is a group of worker threads used for certain background tasks. Its size can be changed using the UV_THREADPOOL_SIZE environment variable.

6. How Does Node.js Handle Blocking and Non-Blocking Code Execution?
- Blocking: Stops other code from running until the operation finishes.
- Non-Blocking: Allows other code to run while waiting for an operation to finish.

 */




//OP1:
//  const express = require("express");
// const fs = require("node:fs");
// const app = express();
// app.use(express.json());

// const port = 8000;
// Add USer
// app.post("/user", (req, res) => {
//   const { name, age, email } = req.body;

//   const users = JSON.parse(fs.readFileSync("./users.json", "utf-8"));

//   const emailExist = users.find((user) => user.email === email);

//   if (emailExist) {
//     return res.json({ message: "email already Exists." });
//   }

//   const newUser = {
//     id: users.length + 1,
//     name,
//     age,
//     email,
//   };

//   users.push(newUser);

//   fs.writeFileSync("./users.json", JSON.stringify(users));
//   res.json({ message: "user added succesfully" });
// });

// Update User
// app.patch("/user/:id", (req, res) => {
//   const id = Number(req.params.id);

//   const { name, age, email } = req.body;

//   const users = JSON.parse(fs.readFileSync("./users.json", "utf-8"));

//   const user = users.find((user) => user.id === id);

//   if (!user) {
//     return res.json({ message: "User ID is not found" });
//   }

//   if (name !== undefined) {
//     user.name = name;
//   }

//   if (age !== undefined) {
//     user.age = age;
//   }

//   if (email !== undefined) {
//     user.email = email;
//   }

//   fs.writeFileSync("./users.json", JSON.stringify(users));
//   res.json({ message: "user updated succesfully." });

// });

// Get ALl users
// app.get("/user", (req, res) => {
//   const users = JSON.parse(fs.readFileSync("./users.json", "utf-8"));

//   res.json(users);
// });

// app.delete("/user/:id", (req, res) => {
//   const id = Number(req.params.id);

//   const users = JSON.parse(fs.readFileSync("./users.json", "utf-8"));

//   const userExsist = users.find((user) => user.id === id);

//   if (!userExsist) {
//     return res.json({ message: "user Id is not found" });
//   }

//   const updatedUsers = users.filter((user) => user.id !== id);

//   fs.writeFileSync("./users.json", JSON.stringify(updatedUsers));

//   res.json({ message: "User Deleted Succesfully" });
// });

// GET user by name
// app.get("/user/getByName", (req, res) => {
//   const name = req.query.name;

//   const users = JSON.parse(fs.readFileSync("./users.json", "utf-8"));

//   const user = users.find(
//     (user) => user.name.toLowerCase() === name.toLowerCase(),
//   );

//   if (!user) {
//     return res.status(404).json({ message: "User not found" });
//   }

//   res.json(user);
// });

//GET Filter users by Min age 
// app.get("/user/filter", (req, res) => {
//   const minAge = Number(req.query.minAge);

//   const users = JSON.parse(fs.readFileSync("./users.json", "utf-8"));

//   const filteredUsers = users.filter((user) => user.age >= minAge);

//   res.json(filteredUsers);
// });

//GET user by ID 
// app.get("/user/:id", (req, res) => {
//   const id = Number(req.params.id);

//   const users = JSON.parse(fs.readFileSync("./users.json", "utf-8"));

//   const user = users.find((user) => user.id === id);

//   if (!user) {
//     return res.status(404).json({ message: "User not found" });
//   }

//   res.json(user);
// });


// app.listen(port,()=>{
// consolg.log(`Server is running on port ${port}`)})
