import { asset } from '../constants/assets'

const fonts: ReadonlyArray<readonly [string, number]> = [
  ['4efb64c98564a485.woff2', 300],
  ['a19207ee16183cf9.woff2', 400],
  ['71a270ac7a117604.woff2', 500],
  ['338e00cfcdd97ba5.woff2', 600],
  ['75281c475ecb3a09.woff2', 700],
]

export function registerFonts() {
  const style = document.createElement('style')
  style.textContent = fonts.map(([fileName, weight]) => `@font-face{font-family:"TT Commons Pro";src:url("${asset(fileName)}") format("woff2");font-weight:${weight};font-display:swap}`).join('')
  document.head.append(style)
}
