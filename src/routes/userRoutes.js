import { Router } from "express";
import * as userService from "../services/userService.js";

const route = Router();

// GET todos
route.get("/", async (req, res, next) => {
  try {
    const users = await userService.getAll();
    res.status(200).json({ data: users });
  } catch (error) {
    next(error);
  }
});

// GET por id
route.get("/:id", async (req, res, next) => {
  try {
    const user = await userService.getById(req.params.id);
    res.status(200).json({ data: user });
  } catch (error) {
    next(error);
  }
});

// POST
route.post("/", async (req, res, next) => {
  try {
    const user = await userService.create(req.body);
    res.status(201).json({ data: user });
  } catch (error) {
    next(error);
  }
});

// PUT
route.put("/:id", async (req, res, next) => {
  try {
    const user = await userService.update(req.params.id, req.body);
    res.status(200).json({ data: user });
  } catch (error) {
    next(error);
  }
});

// DELETE
route.delete("/:id", async (req, res, next) => {
  try {
    const result = await userService.remove(req.params.id);
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
});

export default route;