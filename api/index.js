// Vercel Serverless Function entry point
const app = require('../server/dist/server.js').default;

module.exports = app;
