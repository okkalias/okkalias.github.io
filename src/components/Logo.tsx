import type { CSSProperties, ReactNode } from 'react'

/** OKKALI A.Ş. amblemi. Rengi metin rengini (currentColor) izler; istenirse geçişli dolgu ve kontur verilir. */
export function Logo({ className, style, fill = 'currentColor', stroke, children }: { className?: string; style?: CSSProperties; fill?: string; stroke?: string; children?: ReactNode }) {
  return (
    <svg viewBox="86 90 720 728" fill={fill} stroke={stroke} aria-hidden className={className} style={style}>
      {children}
      <path pathLength={1} fillRule="evenodd" d="M616 140L312 447L624 765A353.5 359.5 0 1 1 616 140ZM504 160L281 384V243A270 270 0 0 0 218 316V562A270 270 0 0 0 281 637V513L510 741A293 296 0 1 1 504 160Z"/>
      <path pathLength={1} d="M655 162L702 208L460 449L704 692L659 740L369 449Z"/>
      <path pathLength={1} fillRule="evenodd" d="M729 240A357 359.5 0 0 1 735 660L684 612L716 556L607 449L571 487L524 441ZM712 342L652 406L735 490A291 296 0 0 0 712 342Z"/>
    </svg>
  )
}
