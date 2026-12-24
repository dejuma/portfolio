const createMDX = require("@next/mdx");

const CV_FILE = "/oluwadunsin-olesin-cv.pdf";

/** @type {import('next').NextConfig} */
const nextConfig = {
  pageExtensions: ["js", "jsx", "mdx"],
  async redirects() {
    // permanent: false so browsers don't cache these and the targets can change.
    return [
      { source: "/cv", destination: CV_FILE },
      { source: "/linkedin", destination: "https://www.linkedin.com/in/olesin/" },
      { source: "/github", destination: "https://github.com/dejuma" },
      // Addresses from the previous version of the site.
      { source: "/assets/docs/JOlesinCV.pdf", destination: CV_FILE },
      { source: "/projects/:path*", destination: "/#projects" },
      { source: "/contact", destination: "/#contact" },
    ].map((redirect) => ({ ...redirect, permanent: false }));
  },
};

module.exports = createMDX()(nextConfig);
