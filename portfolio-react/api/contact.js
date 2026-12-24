
import app from '../server/app.js'

export default function handler(req, res) {
  req.url = '/api/contact'
  return app(req, res)
}
