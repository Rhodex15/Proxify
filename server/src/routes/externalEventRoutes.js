import express from "express";

import {
    getNearbyExternalEvents
} from "../controllers/externalEventController.js";

import {
    validateExternalEventQuery
} from "../validators/externalEventValidator.js";

const router = express.Router();

router.get(
    "/nearby",
    validateExternalEventQuery,
    getNearbyExternalEvents
);

export default router;
