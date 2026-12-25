import express from "express";

import {
    getNearbyMapData
} from "../controllers/mapController.js";

import {
    mapValidator
} from "../validators/mapValidator.js";

const router = express.Router();

router.get(
    "/nearby",
    mapValidator,
    getNearbyMapData
);

export default router;
