import { createAuthClient } from "better-auth/client";

const authClient = createAuthClient({
  baseURL: process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
  fetchOptions: {
    // A dropped connection comes back as an error the forms can show, instead of throwing.
    customFetchImpl: (...args) =>
      fetch(...args).catch(() => Response.json({ code: "UNREACHABLE" }, { status: 503 })),
  },
});

export const UNREACHABLE = "Couldn't reach the server. Check your connection and try again.";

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
