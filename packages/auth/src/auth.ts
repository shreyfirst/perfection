import { $senv } from "@olive/env/server";
import { sendOtpEmail } from "@olive/mailer";
import { getEM } from "@olive/orm";
import { Profile } from "@olive/orm/entities";
import { betterAuth } from "better-auth";
import { emailOTP, organization } from "better-auth/plugins";
import { Pool } from "pg";

const pool = new Pool({
  connectionString: `${$senv.DATABASE_URL}?options=-c search_path=auth`,
});

export const authPath = "/api/auth";

export const auth = betterAuth({
  baseURL: `https://${$senv.PUBLIC_CONTROLPLANE_HOST}`,
  basePath: authPath,
  trustedOrigins: [`https://${$senv.PUBLIC_THEATER_HOST}`],
  secret: $senv.AUTH_SECRET,
  database: pool,
  socialProviders: {
    google: {
      clientId: $senv.GOOGLE_CLIENT_ID,
      clientSecret: $senv.GOOGLE_CLIENT_SECRET,
      prompt: "select_account",
    },
  },
  plugins: [
    emailOTP({
      otpLength: 6,
      expiresIn: 300,
      async sendVerificationOTP({ email, otp, type }) {
        await sendOtpEmail({ to: email, otp, type });
      },
    }),
    organization({
      allowUserToCreateOrganization: true,
    }),
  ],
  databaseHooks: {
    user: {
      create: {
        async after(user) {
          const em = await getEM();
          const existing = await em.findOne(Profile, {
            authUserId: user.id,
          });
          if (!existing) {
            const profile = new Profile();
            profile.authUserId = user.id;
            profile.email = user.email;
            profile.name = user.name || "";
            await em.persistAndFlush(profile);
          }
        },
      },
    },
  },
  advanced: {
    crossSubDomainCookies: {
      enabled: true,
      domain: $senv.PUBLIC_THEATER_HOST,
    },
    useSecureCookies: true,
  },
});

export type Auth = typeof auth;
