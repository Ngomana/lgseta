import jwt, { SignOptions } from "jsonwebtoken";
import { TRoles } from "@athlon/types";
import { authEnvVariable } from "./auth.env";

interface AccessTokenPayload {
  userId: number;
  roles: TRoles;
}

export async function generateAccessToken(userId: number, roles: TRoles) {
  const payload: AccessTokenPayload = { userId, roles };
  return new Promise<string>((resolve, reject) => {
    jwt.sign(payload, authEnvVariable.JWT_SECRET, { expiresIn: authEnvVariable.JWT_EXPIRY as any },
      (err, token) => (err || !token) ? reject(new Error("Failed to generate access token")) : resolve(token)
    );
  });
}