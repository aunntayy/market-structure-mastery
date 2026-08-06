import { getUncachableResendClient } from './resendClient';
import { logger } from './lib/logger';

interface PurchaseConfirmationParams {
  toEmail: string;
  customerName?: string;
  planName: string;
  planType: 'subscription' | 'one_time';
  amount: number;
  currency: string;
}

function formatAmount(amount: number, currency: string): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency.toUpperCase(),
  }).format(amount / 100);
}

function getAppBaseUrl(): string {
  return process.env.BASE_URL || process.env.PUBLIC_APP_URL || 'https://institutionaledgetrading.com';
}

export async function sendApplicationUnderReviewEmail(params: { toEmail: string; customerName?: string; }): Promise<void> {
  const { toEmail, customerName } = params;
  const displayName = customerName || 'Trader';
  const baseUrl = getAppBaseUrl();

  try {
    const { client, fromEmail } = await getUncachableResendClient();

    await client.emails.send({
      from: `Institutional Edge Trading <${fromEmail}>`,
      to: toEmail,
      subject: 'Your application is under review',
      html: `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Your application is under review</title>
</head>
<body style="margin:0;padding:0;background:#0f1729;font-family:'Inter',Arial,sans-serif;color:#e2e8f0;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#0f1729;padding:40px 0;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="background:#1a2540;border-radius:12px;overflow:hidden;border:1px solid #1e3058;">
          <tr>
            <td style="background:linear-gradient(135deg,#1a2540 0%,#0f1729 100%);padding:32px 40px;border-bottom:1px solid #1e3058;">
              <span style="font-size:15px;font-weight:700;color:#e2e8f0;">Institutional<span style="color:#c9a227;">Edge</span> Trading</span>
            </td>
          </tr>
          <tr>
            <td style="padding:40px 40px 32px;">
              <h1 style="margin:0 0 8px;font-size:26px;font-weight:700;color:#f8fafc;">Thanks for applying, ${displayName}</h1>
              <p style="margin:0 0 16px;font-size:15px;color:#94a3b8;line-height:1.6;">
                We’ve received your application and it is now under review. We’ll reach out with the next step as soon as we’ve completed the review.
              </p>
              <table cellpadding="0" cellspacing="0">
                <tr>
                  <td style="background:#c9a227;border-radius:6px;">
                    <a href="${baseUrl}" style="display:inline-block;padding:12px 28px;font-size:14px;font-weight:600;color:#0f1729;text-decoration:none;">
                      Visit the site
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding:24px 40px;background:#0f1729;">
              <p style="margin:0;font-size:11px;color:#334155;">
                Educational purposes only. Not financial advice. Trading involves significant risk of loss.
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
      `.trim(),
    });

    logger.info({ toEmail }, 'Application under-review email sent');
  } catch (err: any) {
    logger.error({ err, toEmail }, 'Failed to send under-review email');
  }
}

export async function sendApplicationApprovedEmail(params: { toEmail: string; customerName?: string; }): Promise<void> {
  const { toEmail, customerName } = params;
  const displayName = customerName || 'Trader';
  const plansUrl = `${getAppBaseUrl()}/plans`;

  try {
    const { client, fromEmail } = await getUncachableResendClient();

    await client.emails.send({
      from: `Institutional Edge Trading <${fromEmail}>`,
      to: toEmail,
      subject: 'Your application has been approved',
      html: `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Your application has been approved</title>
</head>
<body style="margin:0;padding:0;background:#0f1729;font-family:'Inter',Arial,sans-serif;color:#e2e8f0;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#0f1729;padding:40px 0;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="background:#1a2540;border-radius:12px;overflow:hidden;border:1px solid #1e3058;">
          <tr>
            <td style="background:linear-gradient(135deg,#1a2540 0%,#0f1729 100%);padding:32px 40px;border-bottom:1px solid #1e3058;">
              <span style="font-size:15px;font-weight:700;color:#e2e8f0;">Institutional<span style="color:#c9a227;">Edge</span> Trading</span>
            </td>
          </tr>
          <tr>
            <td style="padding:40px 40px 32px;">
              <h1 style="margin:0 0 8px;font-size:26px;font-weight:700;color:#f8fafc;">Congratulations, ${displayName}!</h1>
              <p style="margin:0 0 18px;font-size:15px;color:#94a3b8;line-height:1.6;">
                Your application has been approved. You can now review the available program tiers and proceed to checkout when you are ready.
              </p>
              <table cellpadding="0" cellspacing="0">
                <tr>
                  <td style="background:#c9a227;border-radius:6px;">
                    <a href="${plansUrl}" style="display:inline-block;padding:12px 28px;font-size:14px;font-weight:600;color:#0f1729;text-decoration:none;">
                      View Your Options
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding:24px 40px;background:#0f1729;">
              <p style="margin:0;font-size:11px;color:#334155;">
                Educational purposes only. Not financial advice. Trading involves significant risk of loss.
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
      `.trim(),
    });

    logger.info({ toEmail }, 'Application approval email sent');
  } catch (err: any) {
    logger.error({ err, toEmail }, 'Failed to send approval email');
  }
}

export async function sendPurchaseConfirmation(params: PurchaseConfirmationParams): Promise<void> {
  const { toEmail, customerName, planName, planType, amount, currency } = params;
  const displayName = customerName || 'Trader';
  const formattedAmount = formatAmount(amount, currency);
  const billingText = planType === 'subscription' ? '/month' : ' (Lifetime Access)';

  try {
    const { client, fromEmail } = await getUncachableResendClient();

    await client.emails.send({
      from: `Institutional Edge Trading <${fromEmail}>`,
      to: toEmail,
      subject: `Welcome to ${planName} — Your membership is active`,
      html: `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Welcome to Institutional Edge Trading</title>
</head>
<body style="margin:0;padding:0;background:#0f1729;font-family:'Inter',Arial,sans-serif;color:#e2e8f0;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#0f1729;padding:40px 0;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="background:#1a2540;border-radius:12px;overflow:hidden;border:1px solid #1e3058;">

          <!-- Header -->
          <tr>
            <td style="background:linear-gradient(135deg,#1a2540 0%,#0f1729 100%);padding:32px 40px;border-bottom:1px solid #1e3058;">
              <table width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td>
                    <table cellpadding="0" cellspacing="0">
                      <tr>
                        <td style="background:#c9a227;border-radius:6px;width:28px;height:28px;text-align:center;vertical-align:middle;">
                          <span style="color:#0f1729;font-weight:900;font-size:14px;">&#9650;</span>
                        </td>
                        <td style="padding-left:10px;">
                          <span style="font-size:15px;font-weight:700;color:#e2e8f0;">Institutional<span style="color:#c9a227;">Edge</span> Trading</span>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Gold accent bar -->
          <tr>
            <td style="height:3px;background:linear-gradient(90deg,transparent,#c9a227,transparent);"></td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="padding:40px 40px 32px;">
              <h1 style="margin:0 0 8px;font-size:26px;font-weight:700;color:#f8fafc;">Welcome, ${displayName}!</h1>
              <p style="margin:0 0 28px;font-size:15px;color:#94a3b8;line-height:1.6;">
                Your membership is now active. Here's a summary of your purchase.
              </p>

              <!-- Plan summary card -->
              <table width="100%" cellpadding="0" cellspacing="0" style="background:#0f1729;border:1px solid #1e3058;border-radius:8px;margin-bottom:28px;">
                <tr>
                  <td style="padding:20px 24px;">
                    <p style="margin:0 0 4px;font-size:11px;text-transform:uppercase;letter-spacing:1px;color:#64748b;">Your Plan</p>
                    <p style="margin:0 0 16px;font-size:20px;font-weight:700;color:#f8fafc;">${planName}</p>
                    <table width="100%" cellpadding="0" cellspacing="0">
                      <tr>
                        <td style="font-size:13px;color:#94a3b8;">Amount charged</td>
                        <td align="right" style="font-size:13px;font-weight:600;color:#c9a227;">${formattedAmount}${billingText}</td>
                      </tr>
                      <tr>
                        <td style="font-size:13px;color:#94a3b8;padding-top:8px;">Access type</td>
                        <td align="right" style="font-size:13px;font-weight:600;color:#e2e8f0;padding-top:8px;">${planType === 'subscription' ? 'Monthly subscription' : 'Lifetime access'}</td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>

              <p style="margin:0 0 8px;font-size:15px;color:#e2e8f0;font-weight:600;">What's next?</p>
              <p style="margin:0 0 24px;font-size:14px;color:#94a3b8;line-height:1.6;">
                Log in to your dashboard to access all course materials, resources, and your community. Everything is ready for you right now.
              </p>

              <!-- CTA button -->
              <table cellpadding="0" cellspacing="0">
                <tr>
                  <td style="background:#c9a227;border-radius:6px;">
                    <a href="https://institutionaledgetrading.com/dashboard" style="display:inline-block;padding:12px 28px;font-size:14px;font-weight:600;color:#0f1729;text-decoration:none;">
                      Access Your Dashboard
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Divider -->
          <tr>
            <td style="height:1px;background:#1e3058;margin:0 40px;"></td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="padding:24px 40px;background:#0f1729;">
              <p style="margin:0 0 8px;font-size:12px;color:#475569;line-height:1.6;">
                This is a confirmation of your purchase from Institutional Edge Trading. If you have any questions about your membership, simply reply to this email.
              </p>
              <p style="margin:0;font-size:11px;color:#334155;">
                Educational purposes only. Not financial advice. Trading involves significant risk of loss.
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>
      `.trim(),
    });

    logger.info({ toEmail, planName }, 'Purchase confirmation email sent');
  } catch (err: any) {
    logger.error({ err, toEmail }, 'Failed to send purchase confirmation email');
  }
}
