import { useMutation, useQuery } from '@tanstack/react-query';
import Router from 'next/router';

import { client, Keys } from '@/api/hooks';
import { callDefault, callReturn } from '@/utils/fetch/core';

import { AccessToken } from './server';

/**
 * Get discord oauth2 access token if logged in, otherwise return null
 */
async function auth() {
  return await callReturn<AccessToken>('/api/auth', {
    request: {
      method: 'GET',
    },
  });
}

export async function logout() {
  await callDefault(`/api/auth/signout`, {
    request: {
      method: 'POST',
    },
  });

  await client.invalidateQueries({ queryKey: Keys.login });
  await Router.push('/');
}

type SessionResult =
  | {
      status: 'authenticated';
      session: AccessToken;
    }
  | {
      status: 'loading' | 'unauthenticated';
      session: null;
    };

export function useSession(): SessionResult {
  const { isError, isPending, data } = useQuery({
    queryKey: Keys.login,
    queryFn: () => auth(),
  });

  if (isError)
    return {
      status: 'unauthenticated',
      session: null,
    };

  if (isPending)
    return {
      status: 'loading',
      session: null,
    };

  return {
    status: 'authenticated',
    session: data,
  };
}

export function useAccessToken() {
  const { session } = useSession();

  return session?.access_token;
}

export function useLogoutMutation() {
  return useMutation({
    mutationKey: ['logout'],
    mutationFn: () => logout(),
  });
}
