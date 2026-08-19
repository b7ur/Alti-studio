import React, { useEffect, useState } from 'react'
import { BUILTIN_MCP_PRESETS, type McpPreset } from '@shared/data/presets/mcpPresets'

export const McpMarketplacePresetList: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'ALL' | 'SEO' | 'GTM' | 'MAIL'>('ALL')
  const [licenseKey, setLicenseKey] = useState('LICENSE-ALTI-DEMO-2026')
  const [credits, setCredits] = useState<number | null>(null)
  const [installedMap, setInstalledMap] = useState<Record<string, boolean>>({})

  const fetchBalance = async () => {
    try {
      const res = await fetch('http://localhost:3001/api/v1/user/balance', {
        headers: { 'x-license-key': licenseKey }
      })
      if (res.ok) {
        const data = await res.json()
        setCredits(data.creditBalance)
      }
    } catch {
      // Gateway offline fallback
      setCredits(100)
    }
  }

  useEffect(() => {
    fetchBalance()
  }, [licenseKey])

  const filteredPresets = BUILTIN_MCP_PRESETS.filter(
    (item) => activeTab === 'ALL' || item.category === activeTab
  )

  const toggleInstall = (id: string) => {
    setInstalledMap((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  return (
    <div className="p-4 border rounded-lg bg-slate-900 text-slate-100 dark space-y-4">
      <div className="flex flex-col md:flex-row justify-between md:items-center gap-2 pb-3 border-b border-slate-800">
        <div>
          <h3 className="text-lg font-bold text-sky-400">🧩 Alti Studio MCP 扩展中心 & Marketplace</h3>
          <p className="text-xs text-slate-400">
            开箱即用集成 GEO-SEO-Claude 与商业级 GTM / Mail 商业能力
          </p>
        </div>

        <div className="flex items-center space-x-3 bg-slate-950 p-2 rounded border border-slate-800">
          <span className="text-xs text-slate-400">License Key:</span>
          <input
            type="text"
            className="bg-slate-900 text-xs px-2 py-1 rounded text-sky-300 border border-slate-700 focus:outline-none"
            value={licenseKey}
            onChange={(e) => setLicenseKey(e.target.value)}
          />
          <div className="text-xs font-bold text-amber-400">
            {credits !== null ? `💳 ${credits} Credits` : '未连接网关'}
          </div>
        </div>
      </div>

      {/* Categories */}
      <div className="flex space-x-2 border-b border-slate-800 pb-2">
        {(['ALL', 'SEO', 'GTM', 'MAIL'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-3 py-1 text-xs rounded transition ${
              activeTab === tab
                ? 'bg-sky-600 text-white font-bold'
                : 'bg-slate-800 text-slate-400 hover:text-slate-200'
            }`}
          >
            {tab === 'ALL' ? '全部预置' : tab}
          </button>
        ))}
      </div>

      {/* Preset Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {filteredPresets.map((preset: McpPreset) => {
          const isInstalled = !!installedMap[preset.id]
          return (
            <div
              key={preset.id}
              className="p-3 bg-slate-800/60 rounded border border-slate-700/60 hover:border-sky-500/50 transition flex flex-col justify-between"
            >
              <div>
                <div className="flex justify-between items-start mb-1">
                  <span className="font-bold text-sm text-slate-100">{preset.name}</span>
                  <span
                    className={`text-[10px] px-2 py-0.5 rounded font-mono ${
                      preset.type === 'stdio'
                        ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                        : 'bg-indigo-950 text-indigo-400 border border-indigo-800'
                    }`}
                  >
                    {preset.type.toUpperCase()}
                  </span>
                </div>
                <p className="text-xs text-slate-400 mb-3">{preset.description}</p>
              </div>

              <div className="flex justify-between items-center pt-2 border-t border-slate-700/40">
                <span className="text-[11px] text-slate-500">
                  {preset.command
                    ? `Command: ${preset.command} ${preset.args?.join(' ')}`
                    : `Endpoint: ${preset.url}`}
                </span>

                <button
                  onClick={() => toggleInstall(preset.id)}
                  className={`px-3 py-1 text-xs rounded transition ${
                    isInstalled
                      ? 'bg-rose-950 text-rose-300 border border-rose-800 hover:bg-rose-900'
                      : 'bg-sky-600 text-white hover:bg-sky-500 font-semibold'
                  }`}
                >
                  {isInstalled ? '卸载' : '一键启用'}
                </button>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
