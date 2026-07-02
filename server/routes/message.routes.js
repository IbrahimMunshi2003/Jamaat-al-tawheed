import express from "express";

import {
    getMessages,
    getMessage,
    deleteMessage,
    markAsRead
} from "../controllers/message.controller.js";

const router = express.Router();

router.get("/", getMessages);

router.get("/:id", getMessage);

router.put("/:id/read", markAsRead);

router.delete("/:id", deleteMessage);

export default router;