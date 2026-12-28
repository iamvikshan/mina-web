import { NextApiRequest, NextApiResponse } from 'next';
import { z } from 'zod';

import {
  AccessToken,
  API_ENDPOINT,
  CLIENT_ID,
  CLIENT_SECRET,
  setServerSession,
} from '@/utils/auth/server';
import { getAbsoluteUrl } from '@/utils/get-absolute-url';

async function exchangeToken(code: string): Promise<AccessToken> {
  const data = {
    client_id: CLIENT_ID,
    client_secret: CLIENT_SECRET,
    grant_type: 'authorization_code',
    code: code,
    redirect_uri: `${getAbsoluteUrl()}/api/auth/callback`,
  };

  const headers = {
    'Content-Type': 'application/x-www-form-urlencoded',
  };

  const response = await fetch(`${API_ENDPOINT}/oauth2/token`, {
    headers,
    method: 'POST',
    body: new URLSearchParams(data),
  });

  if (response.ok) {
    return (await response.json()) as AccessToken;
  } else {
    throw new Error('Failed to exchange token');
  }
}

const querySchema = z.object({
  code: z.string(),
  state: z
    .string()
    .optional()
    //Handle unsupported locales
    .transform((v) => {
      if (v === null || v === undefined) return undefined;
      return (['en', 'cn', 'ja'] as const).find((locale) => locale === v);
    }),
});

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  const query = querySchema.safeParse(req.query);

  if (!query.success) {
    return res.status(400).json('Invalid query param');
  }

  const { code, state } = query.data;
  const token = await exchangeToken(code);

  setServerSession(req, res, token);
  res.redirect(state ? `/${state}/dash` : `/dash`);
}
