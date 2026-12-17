// Baseline hardening. A full Content-Security-Policy needs per-request nonces
// for Next's inline scripts, so it's left for when there's a concrete need.
const securityHeaders = [
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

// Sign-in only works on the host in NEXT_PUBLIC_APP_URL, so send the old Vercel address there.
const OLD_HOST = "recipe-tracker-azure.vercel.app";
const LIVE_URL = "https://recipe-tracker-suhaib.vercel.app";

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: OLD_HOST }],
        destination: `${LIVE_URL}/:path*`,
        permanent: false,
      },
    ];
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
