import express from "express";
import {
  createAnonymousSession,
  getAnonymousSession,
} from "../controller/auth.controller";
import { tryCatch } from "../../utils/tryCatch";

const router = express.Router();

router.post("/anonymous", tryCatch(createAnonymousSession));
router.get("/anonymous", tryCatch(getAnonymousSession));

export default router;
