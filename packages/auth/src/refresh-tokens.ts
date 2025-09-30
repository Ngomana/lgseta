import { TRoles } from "@athlon/types";
import jwt, { SignOptions } from "jsonwebtoken";
import { authEnvVariable } from "./auth.env";

interface AccessTokenPayload {
  userId: number;
  roles: TRoles;
}

export async function generateRefreshToken(userId: number, roles: TRoles) {
  const payload: AccessTokenPayload = { userId, roles };
  return new Promise<string>((resolve, reject) => {
    jwt.sign(payload, authEnvVariable.REFRESH_TOKEN_SECRET, { expiresIn: "30d" },
      (err, token) => (err || !token) ? reject(new Error("Failed to generate refresh token")) : resolve(token)
    );
  });
}