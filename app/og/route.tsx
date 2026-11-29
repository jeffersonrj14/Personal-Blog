import { ImageResponse } from 'next/og'
import { readFileSync } from 'fs'
import { join } from 'path'

export function GET() {
  const imageData = readFileSync(join(process.cwd(), 'public/og.png'))
  const base64 = `data:image/png;base64,${imageData.toString('base64')}`

  return new ImageResponse(
    <div tw='flex w-full h-full'>
      <img src={base64} tw='w-full h-full' style={{ objectFit: 'cover' }} />
    </div>,
    { width: 1200, height: 630 }
  )
}
