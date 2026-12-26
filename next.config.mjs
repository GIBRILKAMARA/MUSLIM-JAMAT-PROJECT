const api = process.env.API_URL || "http://127.0.0.1:8000";
const headers = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];
export default {
  poweredByHeader: false,
  skipTrailingSlashRedirect: true,
  async rewrites() {
    return [{ source: "/api/:path*/", destination: `${api}/api/:path*/` }];
  },
  async headers() {
    return [{ source: "/:path*", headers }];
  },
};
