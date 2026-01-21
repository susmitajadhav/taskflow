import { registerUser, loginUser } from '../services/auth.service.js';

export async function register(req, res) {
  const user = await registerUser(req.body);

  res.status(201).json({
    id: user._id,
    email: user.email,
    role: user.role
  });
}

export async function login(req, res) {
  const { accessToken, refreshToken } = await loginUser(req.body);

  res.cookie('refreshToken', refreshToken, {
    httpOnly: true,
    sameSite: 'strict'
  });

  res.status(200).json({ accessToken });
}
