'use client'

import { useMemo, useState } from 'react'
import { DefaultChatTransport } from 'ai'
import { Chat, useChat } from '@ai-sdk/react'
import { Streamdown } from 'streamdown'
import { PageHeader } from '@/components/forex/page-header'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { SendIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

const SUGGESTIONS = [
  'Is this a good time to buy EUR/USD?',
  'Where should my stop loss go on a breakout trade?',
  'RSI overbought hai, iska matlab kya hai?',
  'How much should I risk per trade with a $500 account?',
]

export default function AssistantPage() {
  const [input, setInput] = useState('')
  const chat = useMemo(
    () =>
      new Chat({
        transport: new DefaultChatTransport({ api: '/api/forex/assistant' }),
      }),
    []
  )
  const { messages, sendMessage, status } = useChat({ chat })

  function submit(text: string) {
    if (!text.trim()) return
    sendMessage({ text })
    setInput('')
  }

  return (
    <div className="flex flex-col h-full max-w-3xl mx-auto p-4 md:p-8">
      <PageHeader
        emoji="🤖"
        title="AI Trading Assistant"
        description="Ask about trend, entries, stop loss, risk and more."
      />

      <div className="flex-1 overflow-y-auto space-y-4 mb-4">
        {messages.length === 0 && (
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">Try asking:</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  onClick={() => submit(s)}
                  className="text-left text-sm rounded-md border border-border px-3 py-2 hover:border-ring hover:bg-accent transition-colors"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}
        {messages.map((message) => (
          <div
            key={message.id}
            className={cn('flex', message.role === 'user' ? 'justify-end' : 'justify-start')}
          >
            <div
              className={cn(
                'max-w-[85%] rounded-lg px-3.5 py-2.5 text-sm',
                message.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-muted'
              )}
            >
              {message.parts.map((part, i) =>
                part.type === 'text' ? (
                  message.role === 'user' ? (
                    <span key={i}>{part.text}</span>
                  ) : (
                    <Streamdown key={i}>{part.text}</Streamdown>
                  )
                ) : null
              )}
            </div>
          </div>
        ))}
        {(status === 'submitted' || status === 'streaming') &&
          messages.at(-1)?.role === 'user' && (
            <div className="flex justify-start">
              <div className="rounded-lg px-3.5 py-2.5 text-sm bg-muted text-muted-foreground animate-pulse">
                Thinking…
              </div>
            </div>
          )}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault()
          submit(input)
        }}
        className="flex items-center gap-2 border-t border-border pt-4"
      >
        <Input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about trend, SL/TP, RSI, risk…"
          disabled={status === 'streaming' || status === 'submitted'}
        />
        <Button type="submit" size="icon" disabled={status !== 'ready' || !input.trim()}>
          <SendIcon className="size-4" />
        </Button>
      </form>
      <p className="text-xs text-muted-foreground mt-2">Educational only — not financial advice.</p>
    </div>
  )
}
