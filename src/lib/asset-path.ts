const rawBasePath = process.env.NEXT_PUBLIC_BASE_PATH ?? ''
export const BASE_PATH = rawBasePath.endsWith('/')
  ? rawBasePath.slice(0, -1)
  : rawBasePath

export function assetPath(src: string): string {
  if (!src || !src.startsWith('/') || !BASE_PATH) return src
  if (src === BASE_PATH || src.startsWith(`${BASE_PATH}/`)) return src
  return `${BASE_PATH}${src}`
}
