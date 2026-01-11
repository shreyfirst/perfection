import { $senv } from "@olive/env/server";
import {
  Body,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  render,
  Section,
  Text,
} from "@react-email/components";
import { Tailwind } from "@react-email/tailwind";
import { createEmailService } from "unemail";
import resendProvider from "unemail/providers/resend";

export type OtpType = "sign-in" | "email-verification" | "forget-password";

interface SendOtpOptions {
  to: string;
  otp: string;
  type: OtpType;
}

const subjects: Record<OtpType, string> = {
  "sign-in": "Your sign-in code",
  "email-verification": "Verify your email address",
  "forget-password": "Reset your password",
};

const titles: Record<OtpType, string> = {
  "sign-in": "Sign in to your account",
  "email-verification": "Verify your email",
  "forget-password": "Reset your password",
};

let emailService: ReturnType<typeof createEmailService> | null = null;

function getEmailService() {
  if (!emailService) {
    emailService = createEmailService({
      provider: resendProvider({
        apiKey: $senv.RESEND_API_KEY,
      }),
    });
  }
  return emailService;
}

function OtpEmail({ otp, type }: { otp: string; type: OtpType }) {
  return (
    <Html>
      <Head />
      <Tailwind>
        <Body className="bg-slate-100 font-sans">
          <Container className="mx-auto max-w-md rounded-lg bg-white p-10">
            <Heading className="mb-6 text-center font-semibold text-2xl text-slate-900">
              {titles[type]}
            </Heading>
            <Text className="mb-4 text-center text-base text-slate-600 leading-6">
              Your verification code is:
            </Text>
            <Section className="mb-6 rounded-lg bg-slate-100 p-6 text-center">
              <Text className="m-0 font-bold text-4xl text-slate-900 tracking-widest">
                {otp}
              </Text>
            </Section>
            <Text className="mb-6 text-center text-base text-slate-600 leading-6">
              This code expires in 5 minutes.
            </Text>
            <Hr className="my-6 border-slate-200" />
            <Text className="m-0 text-center text-slate-400 text-xs">
              If you didn&apos;t request this code, you can safely ignore this
              email.
            </Text>
          </Container>
        </Body>
      </Tailwind>
    </Html>
  );
}

export async function sendOtpEmail({ to, otp, type }: SendOtpOptions) {
  const service = getEmailService();
  const html = await render(<OtpEmail otp={otp} type={type} />);

  const result = await service.sendEmail({
    from: { email: $senv.EMAIL_FROM },
    to: { email: to },
    subject: subjects[type],
    html,
  });

  if (!result.success) {
    throw new Error(result.error?.message ?? "Failed to send email");
  }
}
