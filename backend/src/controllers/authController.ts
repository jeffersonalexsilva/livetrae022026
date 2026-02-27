import { Request, Response } from 'express';
import { directus, directusAsUser } from '../services/directus';
import { readMe } from '@directus/sdk';

export const loginController = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, password, otp } = req.body;
    
    const authData = await directus.login(
      { email, password },
      { mode: 'json', otp }
    );
    
    const token = authData.access_token;
    if (!token) {
      res.status(401).json({ message: 'Falha ao autenticar no Directus' });
      return;
    }

    const userClient = directusAsUser(token);
    const me: any = await userClient.request(readMe({ fields: ['*'] }));
    const account =
      typeof me?.account === 'object' && me?.account !== null
        ? me.account.id
        : me?.account ?? me?.account_id ?? null;
    const user = {
      id: me?.id,
      first_name: me?.first_name,
      last_name: me?.last_name,
      email: me?.email,
      role: me?.role,
      status: me?.status,
      account,
    };

    res.json({
      user,
      token,
      expires: authData.expires
    });
  } catch (error: any) {
    const message =
      error?.errors?.[0]?.message ??
      error?.message ??
      'Credenciais inválidas ou erro no servidor';
    console.error('Login error:', message);
    res.status(401).json({ message });
  }
};

export const logoutController = async (req: Request, res: Response): Promise<void> => {
  try {
    // In a stateless JWT setup, logout is mostly client-side (clearing token).
    // If using refresh tokens, we would invalidate them here.
    // directus.logout(); 
    res.json({ message: 'Logout realizado com sucesso' });
  } catch (error: any) {
    res.status(500).json({ message: 'Erro ao realizar logout' });
  }
};

export const registerController = async (req: Request, res: Response): Promise<void> => {
  try {
    const { name, email, password, cep } = req.body;
    
    // Note: Registration logic usually requires an Admin token or a public role with create permissions.
    // For BFF pattern, we might need a Service Account token to create users if the public role is restricted.
    // Assuming for now the 'directus' client can handle it or we use a static token for registration.
    
    // 1. Create User (This might fail if public role cannot create users)
    // Real implementation would likely require a separate client instance with admin privileges.
    
    res.status(501).json({ message: 'Registro via API ainda não implementado totalmente (requer token administrativo)' });
    
  } catch (error: any) {
    console.error('Register error:', error);
    res.status(500).json({ message: 'Erro ao registrar usuário' });
  }
};
