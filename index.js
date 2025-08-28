const { https } = require('firebase-functions');
const next = require('next');
const {_API_HANDLER} = require('@genkit-ai/next');

const isDev = process.env.NODE_ENV !== 'production';

const server = next({
  dev: isDev,
  conf: { distDir: '.next' },
});

const nextjsHandle = server.getRequestHandler();

exports.nextServer = https.onRequest((req, res) => {
  return server.prepare().then(() => {
    if (req.path.startsWith('/api/genkit')) {
      req.url = req.url.replace(/^\/api\/genkit/, '');
      return _API_HANDLER(req, res);
    }
    return nextjsHandle(req, res);
  });
});
