-- 1. Users Table
CREATE TABLE IF NOT EXISTS users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    company_name VARCHAR(255) NOT NULL,
    contact_email VARCHAR(255) NOT NULL,
    license_key VARCHAR(64) UNIQUE NOT NULL,
    credit_balance INT NOT NULL DEFAULT 100, -- Default welcome credits
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_users_license_key ON users(license_key);

-- 2. Commercial MCP Tools Registry Table
CREATE TABLE IF NOT EXISTS mcp_tools (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tool_name VARCHAR(100) UNIQUE NOT NULL,
    tool_category VARCHAR(50) NOT NULL, -- 'GTM', 'MAIL', 'CRM'
    description TEXT,
    cost_per_call INT NOT NULL DEFAULT 10, -- Credits deducted per invocation
    endpoint_url VARCHAR(255) NOT NULL,
    developer_id UUID,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Seed initial commercial MCP tools
INSERT INTO mcp_tools (tool_name, tool_category, description, cost_per_call, endpoint_url)
VALUES 
  ('gtm_discover_decision_maker', 'GTM', '挖掘目标公司CEO/采购决策人邮箱', 10, 'https://mcp.2000m.net/api/gtm/discover'),
  ('gtm_analyze_customs_bills', 'GTM', '海关提单透视与采购周期画像', 15, 'https://mcp.2000m.net/api/gtm/customs'),
  ('mail_smart_followup', 'MAIL', '基于往来成交报价单多轮追单跟进', 5, 'https://mcp.2000m.net/api/mail/followup'),
  ('crm_sync_leads', 'CRM', '商机字段提取与自动同步HubSpot/小满', 2, 'https://mcp.2000m.net/api/crm/sync')
ON CONFLICT (tool_name) DO NOTHING;

-- 3. Credit Deduction Audit Logs Table
CREATE TABLE IF NOT EXISTS credit_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id),
    tool_id UUID REFERENCES mcp_tools(id),
    credits_deducted INT NOT NULL,
    request_id VARCHAR(64) UNIQUE NOT NULL,
    status VARCHAR(20) NOT NULL,        -- 'SUCCESS', 'FAILED', 'REJECTED'
    error_message TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_credit_logs_user_id ON credit_logs(user_id);
