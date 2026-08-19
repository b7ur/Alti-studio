import React, { useState } from 'react'
import { anonymizationEngine } from '@shared/security/AnonymizationEngine'
import type { AnonymizationMap } from '@shared/security/types'

export const AnonymizationDrawer: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [inputText, setInputText] = useState('')
  const [anonymizedText, setAnonymizedText] = useState('')
  const [map, setMap] = useState<AnonymizationMap>({})
  const [restoredText, setRestoredText] = useState('')

  const handleTest = () => {
    const res = anonymizationEngine.anonymizeFast(inputText)
    setAnonymizedText(res.anonymizedText)
    setMap(res.map)
    const restored = anonymizationEngine.deanonymize(res.anonymizedText, res.map)
    setRestoredText(restored)
  }

  return (
    <div className="p-4 border rounded-lg bg-slate-900 text-slate-100 dark">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-bold text-sky-400">🛡️ alti-studio 本地双向脱敏审查面板</h3>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="px-3 py-1 bg-sky-600 hover:bg-sky-500 rounded text-sm text-white transition"
        >
          {isOpen ? '收起面板' : '展开测试'}
        </button>
      </div>

      {isOpen && (
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-400 mb-1">
              原始文本 (含敏感信息测试，如邮件/电话/IP)：
            </label>
            <textarea
              className="w-full p-2 text-sm bg-slate-800 border border-slate-700 rounded text-slate-200 focus:outline-none focus:border-sky-500"
              rows={3}
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="请输入测试文本，例如：请发邮件至 client@acme.com 或拨打 +86 13800138000 确认产品价格..."
            />
            <button
              onClick={handleTest}
              className="mt-2 px-4 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded text-sm transition"
            >
              运行本地脱敏
            </button>
          </div>

          {anonymizedText && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="p-3 bg-slate-800/80 rounded border border-amber-500/30">
                <span className="font-bold text-amber-400 block mb-1">
                  📤 外发公有云文本 (已脱敏占位符)：
                </span>
                <p className="whitespace-pre-wrap text-amber-200">{anonymizedText}</p>
              </div>

              <div className="p-3 bg-slate-800/80 rounded border border-emerald-500/30">
                <span className="font-bold text-emerald-400 block mb-1">
                  📥 本地渲染文本 (反向还原结果)：
                </span>
                <p className="whitespace-pre-wrap text-emerald-200">{restoredText}</p>
              </div>
            </div>
          )}

          {Object.keys(map).length > 0 && (
            <div className="p-3 bg-slate-950 rounded border border-slate-800">
              <span className="text-xs font-bold text-slate-400 block mb-1">
                🔒 本地加密 Session 映射字典：
              </span>
              <pre className="text-[11px] text-slate-400 overflow-x-auto">
                {JSON.stringify(map, null, 2)}
              </pre>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
