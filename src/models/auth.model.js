import { comparePassword, hashPassword } from "../utils/hash.js";
import { generateToken } from "../utils/jwt.js";
import { UserModel } from "./user.model.js";

export class AuthModel {
  static async login(username, password) {
    const user = await UserModel.getByUsername(username);
    if (!user) return null;

    const isPasswordValid = await comparePassword(password, user.password);
    if (!isPasswordValid) return null;

    const token = generateToken({
      id: user.id,
      username: user.username,
      name: user.name,
      role: user.role,
    });

    return {
      token,
      user: {
        id: user.id,
        username: user.username,
        name: user.name,
        role: user.role,
      },
    };
  }

    static async register({ name, username, password }) {
    const hashedPassword = await hashPassword(password);
    return await UserModel.create({
      name,
      username,
      password: hashedPassword,
      role: "MEMBER",
    });
  }
}