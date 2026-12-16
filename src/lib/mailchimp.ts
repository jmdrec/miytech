export type MailchimpConfig = {
  apiKey: string;
  audienceId: string;
  serverPrefix: string;
};

export function getMailchimpConfig(): MailchimpConfig | null {
  const apiKey = process.env.MAILCHIMP_API_KEY;
  const audienceId = process.env.MAILCHIMP_AUDIENCE_ID;
  const serverPrefix = process.env.MAILCHIMP_SERVER_PREFIX;

  if (!apiKey || !audienceId || !serverPrefix) {
    return null;
  }

  return { apiKey, audienceId, serverPrefix };
}

export function isMailchimpConfigured(): boolean {
  return getMailchimpConfig() !== null;
}

export function mailchimpAuthHeader(apiKey: string): string {
  return `Basic ${Buffer.from(`miy-registration:${apiKey}`).toString("base64")}`;
}

export function mailchimpMembersUrl(
  serverPrefix: string,
  audienceId: string,
): string {
  return `https://${serverPrefix}.api.mailchimp.com/3.0/lists/${audienceId}/members`;
}
