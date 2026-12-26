import express from "express";
import { createAnonymousSession } from "../controller/auth.controller";

const router = express.Router();

router.post("/anonymous", createAnonymousSession);

export default router;
