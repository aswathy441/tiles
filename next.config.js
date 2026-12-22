module.exports = {
  reactStrictMode: true,
  async headers() {
    return [
      {
        source: '/:path*',
        has: [
          { type: 'host', value: 'unitys-tiles.vercel.app' },
        ],
        headers: [
          {
            key: 'X-Robots-Tag',
            value: 'noindex',
          },
        ],
      },
    ];
  },
};
