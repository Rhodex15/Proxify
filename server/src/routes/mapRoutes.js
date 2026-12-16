import express from "express";

import {
    getNearbyMapData
} from "../controllers/mapController.js";

import {
    validateMapQuery
} from "../validators/mapValidator.js";

const router = express.Router();

router.get(
    "/nearby",
    validateMapQuery,
    getNearbyMapData
);

export default router;
