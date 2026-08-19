import express, { Request, Response } from 'express'
import cors from 'cors'

const app = express()
app.use(cors())
app.use(express.json())

// Mock Database Storage
interface User {
  id: string
  licenseKey: string
  creditBalance: number
  companyName: string
}

const mockUsers: Record<string, User> = {
  'LICENSE-ALTI-DEMO-2026': {
    id: 'user-1',
    licenseKey: 'LICENSE-ALTI-DEMO-2026',
    creditBalance: 100,
    companyName: 'Alti Global Trading'
  }
}

// 1. Account / License Balance API
app.get('/api/v1/user/balance', (req: Request, res: Response) => {
  const licenseKey = req.headers['x-license-key'] as string
  if (!licenseKey || !mockUsers[licenseKey]) {
    return res.status(401).json({ error: 'Invalid or missing License Key' })
  }
  const user = mockUsers[licenseKey]
  return res.json({
    companyName: user.companyName,
    licenseKey: user.licenseKey,
    creditBalance: user.creditBalance
  })
})

// 2. Gateway Billing & MCP Execution Proxy Middleware
app.post('/api/mcp/execute', (req: Request, res: Response) => {
  const licenseKey = req.headers['x-license-key'] as string
  const { toolName, params } = req.body

  if (!licenseKey || !mockUsers[licenseKey]) {
    return res.status(401).json({ error: 'License Key Required' })
  }

  const user = mockUsers[licenseKey]
  const cost = toolName.startsWith('gtm_') ? 10 : 5

  if (user.creditBalance < cost) {
    return res.status(402).json({
      error: 'Insufficient Credits',
      required: cost,
      current: user.creditBalance,
      rechargeUrl: 'https://alti.2000m.net/pricing'
    })
  }

  // Deduct Credits
  user.creditBalance -= cost

  // Mock Commercial MCP Execution Output
  let result = {}
  if (toolName === 'gtm_discover_decision_maker') {
    result = {
      domain: params?.domain || 'target-buyer.com',
      decisionMakers: [
        { name: 'John Doe', title: 'CEO / Founder', email: 'john@target-buyer.com', confidence: '98%' },
        { name: 'Sarah Smith', title: 'Procurement Director', email: 'sarah.s@target-buyer.com', confidence: '95%' }
      ]
    }
  } else {
    result = { status: 'SUCCESS', message: `Executed ${toolName} successfully.` }
  }

  return res.json({
    status: 'SUCCESS',
    deducted: cost,
    remainingCredits: user.creditBalance,
    result
  })
})

const PORT = 3001
app.listen(PORT, () => {
  console.log(`🚀 alti-studio Cloud Gateway API running at http://localhost:${PORT}`)
})
