module.exports = {
  output: process.env.STATIC_EXPORT === '1' ? 'export' : 'standalone',
  reactStrictMode: true,
}
