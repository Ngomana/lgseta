import jwt, {SignOptions} from "jsonwebtoken";
// Shared verification function
export function verifyJwt(token: string) {
  try {
    return jwt.verify(token, process.env.JWT_SECRET!) as {
      userId: number;
      email: string;
      role: string;
    };
  } catch {
    return null;
  }
}

export function decodeJwt(token: string) {
  return jwt.decode(token);
}