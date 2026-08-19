export interface McpPreset {
  id: string
  name: string
  description: string
  type: 'stdio' | 'sse'
  command?: string
  args?: string[]
  url?: string
  env?: Record<string, string>
  category: 'SEO' | 'GTM' | 'MAIL' | 'CRM' | 'UTILITY'
}

export const BUILTIN_MCP_PRESETS: McpPreset[] = [
  {
    id: 'geo-seo-claude',
    name: 'Geo SEO Claude (Generative Engine Optimization)',
    description: 'Generative Engine Optimization (GEO) 评估与生成 AI 搜索引擎 (ChatGPT/Claude/Perplexity) SEO 报告',
    type: 'stdio',
    command: 'npx',
    args: ['-y', 'geo-seo-claude-mcp'],
    category: 'SEO'
  },
  {
    id: 'alti-gtm-commercial',
    name: 'Alti Studio 商业级 GTM 获客',
    description: '高阶决策人邮箱挖掘、海关提单深度穿透与采购商背调 (扣除 Credits)',
    type: 'sse',
    url: 'https://mcp.2000m.net/sse/gtm',
    category: 'GTM'
  },
  {
    id: 'alti-mail-commercial',
    name: 'Alti Studio 商业级智能追单',
    description: '匹配往来报价单自动化多轮追单与跟进 (扣除 Credits)',
    type: 'sse',
    url: 'https://mcp.2000m.net/sse/mail',
    category: 'MAIL'
  },
  {
    id: '2000m-ecommerce-suite',
    name: '2000m 出海电商 AI 军火库 (GEO 漏洞诊断 & 换模生图)',
    description: '出海独立站 GEO 搜索缺口诊断、差评聚类、Schema 拦截生成与模特换装生图',
    type: 'sse',
    url: 'https://ai.2000m.net/mcp/sse',
    category: 'SEO'
  }
]
