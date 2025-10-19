import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { findUser } from "@/lib/authHelper";
import { User } from "@/types/users";

const authOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        username: { label: "Username", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.username || !credentials?.password) return null;

        const userExist = findUser(
          credentials?.username,
          credentials?.password
        );
        if (userExist) return { id: "1", name: credentials?.username };
        return null;
      },
    }),
  ],
  secret: "randomkey",
};

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };
