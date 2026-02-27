"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const consumptionController_1 = require("../controllers/consumptionController");
const router = (0, express_1.Router)();
router.get('/:accountId', consumptionController_1.getConsumptionController);
exports.default = router;
