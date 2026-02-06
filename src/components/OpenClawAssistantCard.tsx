import React, { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

type AskResponse = {
  ok: boolean
  error?: string
  result?: {
    payloads?: Array<{ text?: string }>
  }
}

const DEFAULT_ENDPOINT = 'http://127.0.0.1:4010/api/ask'

export default function OpenClawAssistantCard() {
  const [endpoint] = useState(DEFAULT_ENDPOINT)
  const [prompt, setPrompt] = useState('Summarize the current page in 3 bullets.')
  const [loading, setLoading] = useState(false)
  const [answer, setAnswer] = useState<string>('')
  const [error, setError] = useState<string>('')

  const ask = async () => {
    setLoading(true)
    setError('')
    setAnswer('')

    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ text: prompt }),
      })

      const data = (await res.json()) as AskResponse
      if (!res.ok || !data.ok) {
        throw new Error(data.error || `Request failed (${res.status})`)
      }

      const txt = data.result?.payloads?.map((p) => p.text).filter(Boolean).join('\n') || ''
      setAnswer(txt)
    } catch (e: any) {
      setError(e?.message || String(e))
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card className="bg-slate-900/50 border-slate-800">
      <CardHeader className="space-y-2">
        <div className="flex items-center justify-between gap-4">
          <CardTitle className="text-lg">Ask OpenClaw (via local proxy)</CardTitle>
          <Badge variant="secondary">openai-codex/gpt-5.2</Badge>
        </div>
        <div className="text-xs text-slate-400">
          Endpoint: <span className="font-mono">{endpoint}</span>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          className="min-h-[90px] w-full rounded-md bg-slate-800 border border-slate-700 px-3 py-2 text-sm text-slate-200 placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
          placeholder="Ask anything…"
        />

        <div className="flex gap-2">
          <Button onClick={ask} disabled={loading || !prompt.trim()} className="bg-emerald-600 hover:bg-emerald-700">
            {loading ? 'Asking…' : 'Ask'}
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => {
              setPrompt('')
              setAnswer('')
              setError('')
            }}
            className="border-slate-700"
          >
            Clear
          </Button>
        </div>

        {error && (
          <div className="text-sm text-red-400 whitespace-pre-wrap">
            {error}
            <div className="mt-2 text-xs text-slate-400">
              Make sure the proxy is running: <span className="font-mono">pnpm server</span>
            </div>
          </div>
        )}

        {answer && <pre className="text-sm whitespace-pre-wrap text-slate-200">{answer}</pre>}
      </CardContent>
    </Card>
  )
}
