import { Models } from '@/ai/constants'
import { NextResponse } from 'next/server'
import { checkBotId } from 'botid/server'
import { generateText, Output } from 'ai'
import { chartScanSchema } from '@/lib/forex/scan-schema'
import { z } from 'zod'
import prompt from './prompt.md'

const bodySchema = z.object({
  imageDataUrl: z.string().startsWith('data:image/'),
  question: z.string().max(500).optional(),
  focusAreas: z.array(z.string()).max(20).optional(),
})

export async function POST(req: Request) {
  const [checkResult, body] = await Promise.all([checkBotId(), req.json()])
  if (checkResult.isBot) {
    return NextResponse.json({ error: 'Bot detected' }, { status: 403 })
  }

  const parsed = bodySchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 })
  }

  const { imageDataUrl, question, focusAreas } = parsed.data

  const textParts = [
    focusAreas?.length ? `Pay particular attention to: ${focusAreas.join(', ')}.` : '',
    question ? `The trader also asked: "${question}"` : '',
  ]
    .filter(Boolean)
    .join('\n')

  try {
    const result = await generateText({
      system: prompt,
      model: Models.AnthropicClaudeSonnet46,
      messages: [
        {
          role: 'user',
          content: [
            { type: 'text', text: textParts || 'Analyze this forex chart.' },
            { type: 'image', image: imageDataUrl },
          ],
        },
      ],
      output: Output.object({ schema: chartScanSchema }),
    })

    return NextResponse.json(result.output)
  } catch (error) {
    console.error('Chart analysis failed', error)
    return NextResponse.json(
      { error: 'Chart analysis failed. Check that AI_GATEWAY_API_KEY is configured.' },
      { status: 502 }
    )
  }
}
