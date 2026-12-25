export const accessCookie = "access_token";
export const refreshCookie = "refresh_token";

/**
 * Lives as long as the refresh token, which pages never get to see. It only says that a
 * sign-in may still be renewed. It proves nothing and opens nothing.
 */
export const signedInCookie = "signed_in";
