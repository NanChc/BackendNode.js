import { AuthService } from "../services/auth.service.js";

export const login = (req, res, next) => {
  try {
    const { email, password } = req.body ?? {};
    const result = AuthService.login(email, password);
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};
