const http = require('http')

const mockUsers = {
  'LICENSE-ALTI-DEMO-2026': {
    id: 'user-1',
    licenseKey: 'LICENSE-ALTI-DEMO-2026',
    creditBalance: 100,
    companyName: 'Alti Global Trading'
  }
}

const server = http.createServer((req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, x-license-key')

  if (req.method === 'OPTIONS') {
    res.writeHead(204)
    res.end()
    return
  }

  const url = new URL(req.url, `http://${req.headers.host}`)

  // 1. Balance Check API
  if (req.method === 'GET' && url.pathname === '/api/v1/user/balance') {
    const licenseKey = req.headers['x-license-key']
    if (!licenseKey || !mockUsers[licenseKey]) {
      res.writeHead(401, { 'Content-Type': 'application/json' })
      res.end(JSON.stringify({ error: 'Invalid or missing License Key' }))
      return
    }
    const user = mockUsers[licenseKey]
    res.writeHead(200, { 'Content-Type': 'application/json' })
    res.end(
      JSON.stringify({
        companyName: user.companyName,
        licenseKey: user.licenseKey,
        creditBalance: user.creditBalance
      })
    )
    return
  }

  // 2. MCP Execute & Billing Proxy API
  if (req.method === 'POST' && url.pathname === '/api/mcp/execute') {
    let body = ''
    req.on('data', (chunk) => (body += chunk))
    req.on('end', () => {
      const licenseKey = req.headers['x-license-key']
      if (!licenseKey || !mockUsers[licenseKey]) {
        res.writeHead(401, { 'Content-Type': 'application/json' })
        res.end(JSON.stringify({ error: 'License Key Required' }))
        return
      }

      const user = mockUsers[licenseKey]
      let parsed = {}
      try {
        parsed = JSON.parse(body)
      } catch (e) {}

      const toolName = parsed.toolName || 'gtm_discover_decision_maker'
      const cost = toolName.startsWith('gtm_') ? 10 : 5

      if (user.creditBalance < cost) {
        res.writeHead(402, { 'Content-Type': 'application/json' })
        res.end(
          JSON.stringify({
            error: 'Insufficient Credits',
            required: cost,
            current: user.creditBalance,
            rechargeUrl: 'https://alti.2000m.net/pricing'
          })
        )
        return
      }

      user.creditBalance -= cost

      let result = {}
      if (toolName === 'gtm_discover_decision_maker') {
        result = {
          domain: parsed.params?.domain || 'target-buyer.com',
          decisionMakers: [
            { name: 'John Doe', title: 'CEO / Founder', email: 'john@target-buyer.com', confidence: '98%' },
            { name: 'Sarah Smith', title: 'Procurement Director', email: 'sarah.s@target-buyer.com', confidence: '95%' }
          ]
        }
      } else {
        result = { status: 'SUCCESS', message: `Executed ${toolName} successfully.` }
      }

      res.writeHead(200, { 'Content-Type': 'application/json' })
      res.end(
        JSON.stringify({
          status: 'SUCCESS',
          deducted: cost,
          remainingCredits: user.creditBalance,
          result
        })
      )
    })
    return
  }

  res.writeHead(404, { 'Content-Type': 'application/json' })
  res.end(JSON.stringify({ error: 'Not Found' }))
})

const PORT = 3001
server.listen(PORT, () => {
  console.log(`🚀 alti-studio Standalone Cloud Gateway API running at http://localhost:${PORT}`)
})
