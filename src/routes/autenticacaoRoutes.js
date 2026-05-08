import express, { Router } from "express";

import {
  cadastrar,
  login,
  logout,
} from "../controllers/autenticacaoController.js";

const router = express.Router();

router.post("/cadastrar", cadastrar);
router.post("/login", login);
router.post("/loggout", logout);

export default router;
