import type { JSX } from "react"
import type { IconProps } from "./types"

export const Icon = ({
  className,
  name,
  width = '24',
  height = '24',
}: IconProps): JSX.Element => {
  return (
    <svg
      className={className}
      width={width}
      height={height}
    >
      <use xlinkHref={`/sprites/general.svg#${name}`} />
    </svg>
  )
}