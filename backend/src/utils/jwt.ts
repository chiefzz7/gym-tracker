import jwt from "jsonwebtoken";
import { env } from "@/config/env";

export interface AuthTokenPayload {
  sub: string; // id do usuário
}

export function signAuthToken(payload: AuthTokenPayload): string {
  return jwt.sign(payload, env.jwtSecret, { expiresIn: env.jwtExpiresIn as jwt.SignOptions["expiresIn"] });
}

export function verifyAuthToken(token: string): AuthTokenPayload {
  return jwt.verify(token, env.jwtSecret) as AuthTokenPayload;
}

export function signResetToken(payload: AuthTokenPayload): string {
  return jwt.sign(payload, env.jwtResetSecret, {
    expiresIn: env.jwtResetExpiresIn as jwt.SignOptions["expiresIn"],
  });
}

export function verifyResetToken(token: string): AuthTokenPayload {
  return jwt.verify(token, env.jwtResetSecret) as AuthTokenPayload;
}
