import { readFileSync } from 'node:fs'
import { createServer } from 'node:http'
import sirv from 'sirv'

const port = Number(process.env.PORT || 3000)
const dir = '.output/public'
const missing = readFileSync(`${dir}/404.html`)
const serve = sirv(dir, {
  onNoMatch(_request, response) {
    response.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' })
    response.end(missing)
  },
})
createServer(serve).listen(port, '127.0.0.1', () => {
  console.log(`Preview at http://127.0.0.1:${port}`)
})
