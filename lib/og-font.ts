/**
 * Fetch Inter 700 subset to `text` for next/og. Returns undefined when offline so the
 * build still succeeds (ImageResponse then falls back to its default font).
 */
export async function loadInterBold(text: string): Promise<ArrayBuffer | undefined> {
  try {
    const css = await (
      await fetch(
        `https://fonts.googleapis.com/css2?family=Inter:wght@700&text=${encodeURIComponent(text)}`,
      )
    ).text()
    const url = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/)?.[1]
    if (!url) return undefined
    const res = await fetch(url)
    return res.ok ? await res.arrayBuffer() : undefined
  } catch {
    return undefined
  }
}
