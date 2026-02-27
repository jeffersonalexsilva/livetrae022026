"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getConsumptionController = void 0;
const sdk_1 = require("@directus/sdk");
// Helper to create a client with the user's token
const getUserClient = (token) => {
    const directusUrl = process.env.DIRECTUS_URL || 'https://traetest.interagencia.com.br';
    return (0, sdk_1.createDirectus)(directusUrl)
        .with((0, sdk_1.rest)())
        .with((0, sdk_1.staticToken)(token));
};
const getConsumptionController = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    try {
        const token = (_a = req.headers.authorization) === null || _a === void 0 ? void 0 : _a.split(' ')[1];
        if (!token) {
            res.status(401).json({ message: 'Token não fornecido' });
            return;
        }
        const { accountId } = req.params;
        const { days } = req.query;
        const client = getUserClient(token);
        // Calculate date filter
        const daysNum = parseInt(days) || 30;
        const cutoffDate = new Date();
        cutoffDate.setDate(cutoffDate.getDate() - daysNum);
        const dateStr = cutoffDate.toISOString().split('T')[0];
        const readings = yield client.request((0, sdk_1.readItems)('consumption_reading', {
            filter: {
                account: {
                    _eq: accountId
                },
                reading_date: {
                    _gte: dateStr
                }
            },
            sort: ['reading_date'],
            limit: -1
        }));
        res.json(readings);
    }
    catch (error) {
        console.error('Consumption error:', error);
        res.status(500).json({ message: 'Erro ao buscar dados de consumo' });
    }
});
exports.getConsumptionController = getConsumptionController;
