import type { NextAuthOptions } from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import CredentialsProvider from "next-auth/providers/credentials";
import { TooManyTries, adminStamp, checkAdminLogin, getAdminCredentials, mayReadFresh, normalEmail } from "@/app/lib/admin-credentials";
import { visitor } from "@/app/lib/limit";

/** Everyone signs in again after this long, however often they visit. */
export const SESSION_SECONDS = 7 * 24 * 60 * 60;

/** The admin's stamp when Google confirms this is the admin's email, otherwise "". */
async function googleStamp(email?: string | null, verified?: boolean): Promise<string> {
  if (!email || verified !== true) return "";
  const admin = await getAdminCredentials({ fresh: mayReadFresh("google") });
  return normalEmail(email) === normalEmail(admin.email) ? adminStamp(admin) : "";
}

// Avoid NEXTAUTH_URL warning in development
if (!process.env.NEXTAUTH_URL && process.env.NODE_ENV === "development") {
  process.env.NEXTAUTH_URL = "http://localhost:3000";
}

export const authOptions: NextAuthOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID ?? "",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET ?? "",
    }),
    CredentialsProvider({
      id: "credentials",
      name: "Email and password",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials, req) {
        if (!credentials?.email || !credentials?.password) return null;
        let admin;
        try {
          admin = await checkAdminLogin(credentials.email, credentials.password, visitor(req?.headers));
        } catch (err) {
          if (err instanceof TooManyTries) throw new Error("TooManyTries");
          console.error("Sign-in could not be checked:", err);
          throw new Error("Unavailable");
        }
        return admin && { id: "admin", email: admin.email, name: "Admin", image: admin.avatarUrl, stamp: adminStamp(admin) };
      },
    }),
  ],
  secret: process.env.AUTH_SECRET,
  session: { strategy: "jwt", maxAge: SESSION_SECONDS },
  callbacks: {
    async signIn({ user, account, profile }) {
      if (account?.provider !== "google") return true;
      try {
        const verified = (profile as { email_verified?: boolean } | undefined)?.email_verified;
        Object.assign(user, { stamp: await googleStamp(profile?.email, verified) });
        return true;
      } catch (err) {
        // Better to ask for another try than to remember the admin as an ordinary visitor.
        console.error("Admin account could not be read during Google sign-in:", err);
        return "/login?error=Unavailable";
      }
    },
    async jwt({ token, user, account }) {
      if (user) {
        token.email = user.email;
        token.name = user.name;
        token.picture = user.image;
        token.provider = account?.provider ?? "credentials";
        token.signedInAt = Date.now();
        token.stamp = (user as { stamp?: string }).stamp ?? "";
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.email = token.email ?? session.user.email;
        session.user.name = token.name ?? session.user.name;
        session.user.image = token.picture ?? session.user.image;
        Object.assign(session, { provider: token.provider });
        // The admin sees a new email or picture straight away. An outage must not sign them out.
        if (token.provider === "credentials") {
          const admin = await getAdminCredentials().catch(() => null);
          if (admin && token.stamp === adminStamp(admin)) {
            session.user.email = admin.email;
            session.user.image = admin.avatarUrl ?? session.user.image;
          }
        }
      }
      return session;
    },
  },
  pages: {
    signIn: "/login",
    error: "/login",
  },
};
