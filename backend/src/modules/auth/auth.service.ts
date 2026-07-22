import { prisma } from "@/config/prisma";
import { AppError } from "@/utils/AppError";
import { hashPassword, comparePassword } from "@/utils/password";
import { signAuthToken, signResetToken, verifyResetToken } from "@/utils/jwt";
import { env } from "@/config/env";
import type { RegisterInput, LoginInput, ForgotPasswordInput, ResetPasswordInput } from "./auth.schema";

function sanitizeUser(user: { id: string; name: string; email: string; createdAt: Date }) {
  return { id: user.id, name: user.name, email: user.email, createdAt: user.createdAt };
}

export const authService = {
  async register(input: RegisterInput) {
    const existing = await prisma.user.findUnique({ where: { email: input.email } });
    if (existing) {
      throw new AppError("Já existe uma conta com este e-mail.", 409);
    }

    const passwordHash = await hashPassword(input.password);
    const user = await prisma.user.create({
      data: { name: input.name, email: input.email, password: passwordHash },
    });

    const token = signAuthToken({ sub: user.id });
    return { user: sanitizeUser(user), token };
  },

  async login(input: LoginInput) {
    const user = await prisma.user.findUnique({ where: { email: input.email } });
    if (!user) {
      throw new AppError("E-mail ou senha inválidos.", 401);
    }

    const passwordMatches = await comparePassword(input.password, user.password);
    if (!passwordMatches) {
      throw new AppError("E-mail ou senha inválidos.", 401);
    }

    const token = signAuthToken({ sub: user.id });
    return { user: sanitizeUser(user), token };
  },

  async me(userId: string) {
    const user = await prisma.user.findUnique({ where: { id: userId } });
    if (!user) {
      throw new AppError("Usuário não encontrado.", 404);
    }
    return sanitizeUser(user);
  },

  // Gera um token de reset e o persiste. Em produção, este link seria
  // disparado por e-mail (ex: via um provedor como SES/SendGrid). Como não
  // há provedor de e-mail configurado neste projeto, o endpoint devolve o
  // link diretamente na resposta — troque esse `return` por um envio de
  // e-mail real quando integrar um serviço de e-mail.
  async forgotPassword(input: ForgotPasswordInput) {
    const user = await prisma.user.findUnique({ where: { email: input.email } });

    // Não revelamos se o e-mail existe ou não (evita enumeração de usuários).
    if (!user) {
      return { message: "Se o e-mail existir, um link de recuperação foi enviado." };
    }

    const token = signResetToken({ sub: user.id });
    const expiresAt = new Date(Date.now() + 60 * 60 * 1000); // 1h

    await prisma.passwordResetToken.create({
      data: { token, userId: user.id, expiresAt },
    });

    const resetLink = `${env.frontendUrl}/reset-password?token=${token}`;

    return {
      message: "Se o e-mail existir, um link de recuperação foi enviado.",
      // Exposto apenas para fins de desenvolvimento/demo, já que não há
      // envio de e-mail real configurado. Remova em produção.
      resetLinkDev: resetLink,
    };
  },

  async resetPassword(input: ResetPasswordInput) {
    let payload;
    try {
      payload = verifyResetToken(input.token);
    } catch {
      throw new AppError("Token de recuperação inválido ou expirado.", 400);
    }

    const tokenRow = await prisma.passwordResetToken.findUnique({ where: { token: input.token } });
    if (!tokenRow || tokenRow.usedAt || tokenRow.expiresAt < new Date()) {
      throw new AppError("Token de recuperação inválido ou expirado.", 400);
    }

    const passwordHash = await hashPassword(input.password);

    await prisma.$transaction([
      prisma.user.update({ where: { id: payload.sub }, data: { password: passwordHash } }),
      prisma.passwordResetToken.update({ where: { id: tokenRow.id }, data: { usedAt: new Date() } }),
    ]);

    return { message: "Senha atualizada com sucesso." };
  },
};
