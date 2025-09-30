import { verifyJwt } from "./validation-token";
import { cookies } from 'next/headers';

export async function getSession(accessToken?: string, refreshToken?: string) {
  // Get tokens from cookies if not provided
  const cookieStore = await cookies();

  const token = accessToken || cookieStore.get("accessToken")?.value;
  const refreshTokenValue = refreshToken || cookieStore.get("refreshToken")?.value;

  if (!token) return { userId: null, roles: null };

  try {
    const decoded = verifyJwt(token);
    if (!decoded) return { userId: null, roles: null };
    return {
      userId: decoded.userId,
      roles: decoded.role
    };
  } catch {
    //if access token is invalid, try to verify refresh token
    if (refreshTokenValue) {
      try {
        const decodedRefresh = verifyJwt(refreshTokenValue);
        if (!decodedRefresh) return { userId: null, roles: null };
        return {
          userId: decodedRefresh.userId,
          roles: decodedRefresh.role
        };
      } catch {
        return { userId: null, roles: null };
      }
    }
    return { userId: null, roles: null };
  }
}
