import React from 'react'

export interface AltiLogoProps extends React.SVGProps<SVGSVGElement> {
  size?: number
}

export function AltiLogo({ size = 32, className = '', ...props }: AltiLogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...props}>
      <rect width="32" height="32" rx="8" fill="url(#alti_logo_gradient)" />
      {/* Dynamic Stylized 'A' icon */}
      <path
        d="M16 7L8 23H12.5L14.2 19.5H17.8L19.5 23H24L16 7ZM15 15.5L16 13.2L17 15.5H15Z"
        fill="white"
      />
      <circle cx="21.5" cy="10.5" r="2" fill="#38BDF8" />
      <defs>
        <linearGradient id="alti_logo_gradient" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
          <stop stopColor="#6366F1" />
          <stop offset="1" stopColor="#3B82F6" />
        </linearGradient>
      </defs>
    </svg>
  )
}
