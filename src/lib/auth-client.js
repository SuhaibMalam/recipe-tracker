import { createAuthClient } from "better-auth/client";

// No baseURL: in the browser Better Auth calls the site the page is on, so sign-in
// and sign-out also work on preview deployments that have no NEXT_PUBLIC_APP_URL.
const authClient = createAuthClient({
  fetchOptions: {
    // A dropped connection comes back as an error the forms can show, instead of throwing.
    customFetchImpl: (...args) =>
      fetch(...args).catch(() => Response.json({ code: "UNREACHABLE" }, { status: 503 })),
  },
});

// What to tell the user when the request never got a real answer; null for any other error.
export function serverErrorMessage(error) {
  if (error.code === "UNREACHABLE") {
    return "Couldn't reach the server. Check your connection and try again.";
  }
  return error.status >= 500 ? "Something went wrong on our side. Try again in a moment." : null;
}

export const {
  signIn,
  signUp,
  signOut,
  updateUser,
  changePassword,
  deleteUser,
  requestPasswordReset,
  resetPassword,
} = authClient;
