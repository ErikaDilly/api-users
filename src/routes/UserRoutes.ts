import { Router } from "express";
import UserController from "../controller/UserController.js";
import UserService from "../services/UserService.js";

const userRouter =  Router();
const userService = new UserService();
const userController = new UserController(userService)

userRouter.get('/users', (req, res) => userController.getAllUsers(req, res));
userRouter.post('/users', (req, res) => userController.addUser(req, res));
userRouter.put('/users/:id', (req, res) => userController.updateUser(req, res));
userRouter.delete('/users/:id', (req, res) => userController.deleteUser(req, res));

export default userRouter;