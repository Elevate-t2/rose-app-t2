import type { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

import authConfig from "./auth.config";
import { LoginApiError, loginApi } from "./lib/auth/apis/login.api";

export const authOptions: NextAuthOptions = {
  ...authConfig,
  secret: process.env.NEXTAUTH_SECRET,

  providers: [
    CredentialsProvider({
      name: "Credentials",

      credentials: {
        username: {
          label: "Username",
          type: "text",
        },
        password: {
          label: "Password",
          type: "password",
        },
      },

      async authorize(credentials) {
        const username = credentials?.username?.trim();
        const password = credentials?.password;

        if (!username || !password) {
          return null;
        }

        try {
          const response = await loginApi({
            username,
            password,
          });

          if (!response.status || !response.payload?.user || !response.payload?.token) {
            return null;
          }

          const user = response.payload.user;

          return {
            id: String(user.id),
            name: `${user.firstName} ${user.lastName}`.trim() || user.username,
            email: user.email,
            username: user.username,
            role: user.role,
            accessToken: response.payload.token,
          };
        } catch (error) {
          console.error("Login error:", error);

          if (error instanceof LoginApiError) {
            if (error.code === "INVALID_CREDENTIALS") {
              return null;
            }
            throw new Error(error.code);
          }

          throw new Error("SERVER_ERROR");
        }
      },
    }),
  ],

  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.accessToken = user.accessToken;
        token.role = user.role;
        token.username = user.username;
      }

      return token;
    },

    async session({ session, token }) {
      if (session.user) {
        session.user.role = token.role;
        session.user.username = token.username;
      }

      return session;
    },
  },
};
