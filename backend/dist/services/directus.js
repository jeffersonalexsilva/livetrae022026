"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.directusAsUser = exports.directus = void 0;
const sdk_1 = require("@directus/sdk");
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const directusUrl = process.env.DIRECTUS_URL || 'https://traetest.interagencia.com.br';
exports.directus = (0, sdk_1.createDirectus)(directusUrl)
    .with((0, sdk_1.rest)())
    .with((0, sdk_1.authentication)());
const directusAsUser = (token) => (0, sdk_1.createDirectus)(directusUrl)
    .with((0, sdk_1.rest)())
    .with((0, sdk_1.staticToken)(token));
exports.directusAsUser = directusAsUser;
