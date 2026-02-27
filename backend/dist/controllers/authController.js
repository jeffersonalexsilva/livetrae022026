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
exports.registerController = exports.logoutController = exports.loginController = void 0;
const directus_1 = require("../services/directus");
const sdk_1 = require("@directus/sdk");
const loginController = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    var _a, _b, _c, _d, _e, _f;
    try {
        const { email, password, otp } = req.body;
        const authData = yield directus_1.directus.login({ email, password }, { mode: 'json', otp });
        const token = authData.access_token;
        if (!token) {
            res.status(401).json({ message: 'Falha ao autenticar no Directus' });
            return;
        }
        const userClient = (0, directus_1.directusAsUser)(token);
        const me = yield userClient.request((0, sdk_1.readMe)({ fields: ['*'] }));
        const user = {
            id: me === null || me === void 0 ? void 0 : me.id,
            first_name: me === null || me === void 0 ? void 0 : me.first_name,
            last_name: me === null || me === void 0 ? void 0 : me.last_name,
            email: me === null || me === void 0 ? void 0 : me.email,
            role: me === null || me === void 0 ? void 0 : me.role,
            status: me === null || me === void 0 ? void 0 : me.status,
            account: (_b = (_a = me === null || me === void 0 ? void 0 : me.account) !== null && _a !== void 0 ? _a : me === null || me === void 0 ? void 0 : me.account_id) !== null && _b !== void 0 ? _b : null,
        };
        res.json({
            user,
            token,
            expires: authData.expires
        });
    }
    catch (error) {
        const message = (_f = (_e = (_d = (_c = error === null || error === void 0 ? void 0 : error.errors) === null || _c === void 0 ? void 0 : _c[0]) === null || _d === void 0 ? void 0 : _d.message) !== null && _e !== void 0 ? _e : error === null || error === void 0 ? void 0 : error.message) !== null && _f !== void 0 ? _f : 'Credenciais inválidas ou erro no servidor';
        console.error('Login error:', message);
        res.status(401).json({ message });
    }
});
exports.loginController = loginController;
const logoutController = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        // In a stateless JWT setup, logout is mostly client-side (clearing token).
        // If using refresh tokens, we would invalidate them here.
        // directus.logout(); 
        res.json({ message: 'Logout realizado com sucesso' });
    }
    catch (error) {
        res.status(500).json({ message: 'Erro ao realizar logout' });
    }
});
exports.logoutController = logoutController;
const registerController = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { name, email, password, cep } = req.body;
        // Note: Registration logic usually requires an Admin token or a public role with create permissions.
        // For BFF pattern, we might need a Service Account token to create users if the public role is restricted.
        // Assuming for now the 'directus' client can handle it or we use a static token for registration.
        // 1. Create User (This might fail if public role cannot create users)
        // Real implementation would likely require a separate client instance with admin privileges.
        res.status(501).json({ message: 'Registro via API ainda não implementado totalmente (requer token administrativo)' });
    }
    catch (error) {
        console.error('Register error:', error);
        res.status(500).json({ message: 'Erro ao registrar usuário' });
    }
});
exports.registerController = registerController;
