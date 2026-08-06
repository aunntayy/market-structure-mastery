export type AuthUser = {
  id?: string | null;
  firstName?: string | null;
  lastName?: string | null;
  username?: string | null;
  primaryEmailAddress?: {
    emailAddress?: string | null;
  } | null;
} | null;

export type AuthState = {
  isLoaded: boolean;
  isSignedIn: boolean;
  user: AuthUser;
  signOut: (options?: { redirectUrl?: string }) => Promise<void>;
  openUserProfile: () => void;
  addListener: (listener: (payload: { user: AuthUser }) => void) => () => void;
};

const fallbackAuthState: AuthState = {
  isLoaded: true,
  isSignedIn: false,
  user: null,
  signOut: async () => {},
  openUserProfile: () => {},
  addListener: () => () => {},
};

export function useAuth(): AuthState {
  return fallbackAuthState;
}
