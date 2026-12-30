 
const BREVO_API_URL = "https://api.brevo.com/v3/smtp/email";

interface BrevoResponse {
  messageId?: string;
  code?: string;
  message?: string;
}

/**
 * Sends transactional emails using Brevo HTTPS API.
 */
async function sendMail(
  to: string,
  subject: string,
  html: string,
) {
  const apiKey = process.env.BREVO_API_KEY;
  const senderEmail = process.env.BREVO_SENDER_EMAIL;

  if (!apiKey) {
    throw new Error("BREVO_API_KEY is not configured.");
  }

  if (!senderEmail) {
    throw new Error("BREVO_SENDER_EMAIL is not configured.");
  }

  const response = await fetch(BREVO_API_URL, {
    method: "POST",
    headers: {
      "accept": "application/json",
      "api-key": apiKey,
      "content-type": "application/json",
    },
    body: JSON.stringify({
      sender: {
        name: "PropIntel AI",
        email: senderEmail,
      },
      to: [{ email: to }],
      subject,
      htmlContent: html,
    }),
  });

  const result = (await response.json()) as BrevoResponse;

  if (!response.ok) {
    console.error("Brevo email error:", {
      status: response.status,
      code: result.code,
      message: result.message,
    });

    throw new Error(
      result.message || "Failed to send email through Brevo."
    );
  }

  console.log("Brevo email sent successfully:", result.messageId);

  return result;
}

/**
 * Password Reset Email
 */
export async function sendPasswordResetEmail(
  email: string,
  name: string,
  resetUrl: string,
) {
  const safeName = escapeHtml(name);

  await sendMail(
    email,
    "Reset Your Password",
    `
      <div style="font-family:Arial,sans-serif;padding:20px">
        <h2>Hello ${safeName},</h2>
        <p>We received a request to reset your password.</p>
        <p>Click below to reset it.</p>
        <a href="${resetUrl}"
           style="display:inline-block;padding:12px 20px;
           background:#2563eb;color:white;text-decoration:none;
           border-radius:6px">
          Reset Password
        </a>
        <p style="margin-top:25px">
          This link expires in 15 minutes.
        </p>
        <p>If you didn't request this, you can ignore this email.</p>
      </div>
    `,
  );
}

/**
 * Email Verification
 */
export async function sendVerificationEmail(
  email: string,
  name: string,
  verificationUrl: string,
) {
  const safeName = escapeHtml(name);

  await sendMail(
    email,
    "Verify Your Email",
    `
      <div style="font-family:Arial,sans-serif;padding:20px">
        <h2>Welcome to PropIntel AI, ${safeName}!</h2>
        <p>Thank you for creating your account.</p>
        <p>Please verify your email address to access all features.</p>
        <a href="${verificationUrl}"
           style="display:inline-block;padding:12px 20px;
           background:#16a34a;color:white;text-decoration:none;
           border-radius:6px">
          Verify Email
        </a>
        <p style="margin-top:25px">
          This verification link expires in 24 hours.
        </p>
        <p>If you didn't create this account, simply ignore this email.</p>
      </div>
    `,
  );
}

/**
 * Escape user-provided text before inserting it into HTML.
 */
function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };

    return entities[character];
  });
}
