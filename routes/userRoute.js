import express from "express";
import {
  create,
  deleteUser,
  getAllUsers,
  getUserById,
  update,
} from "../controller/userController.js";
import User from "../model/userModel.js";

const route = express.Router();

// POST /api/user
route.post("/user", create);

route.get("/users", getAllUsers);

route.get("/users/:id", getUserById);

route.put("/user/:id", update);

route.delete("/delete/user/:id", deleteUser);

export default route;
