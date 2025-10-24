'use client'

import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import * as React from 'react'
import { cn } from '@/lib/utils'

const typographyVariants = cva('', {
  variants: {
    variant: {
      h1: 'scroll-m-20 text-4xl font-extrabold tracking-tight',
      h2: 'scroll-m-20 border-b pb-2 text-3xl font-semibold tracking-tight first:mt-0',
      h3: 'scroll-m-20 text-2xl font-semibold tracking-tight',
      h4: 'scroll-m-20 text-xl font-semibold tracking-tight',
      h5: 'scroll-m-20 text-lg font-semibold tracking-tight',
      p: 'leading-7 [&:not(:first-child)]:mt-6',
      blockquote: 'mt-6 border-l-2 pl-6 italic',
    },
    size: {
      small: 'text-sm',
      normal: '',
      large: 'text-lg',
    },
    colorVariant: {
      default: '',
      secondary: 'text-secondary-foreground',
      muted: 'text-muted-foreground',
      primary: 'text-primary',
      danger: 'text-destructive',
      success: 'text-green-600 dark:text-green-400',
      info: 'text-blue-600 dark:text-blue-400',
    },
  },
  defaultVariants: {
    variant: 'p',
    size: 'normal',
    colorVariant: 'default',
  },
})

export interface TypographyProps
  extends Omit<React.HTMLAttributes<HTMLElement>, 'color'>,
    VariantProps<typeof typographyVariants> {
  asChild?: boolean
  color?: VariantProps<typeof typographyVariants>['colorVariant']
}

const Typography = React.forwardRef<HTMLElement, TypographyProps>(
  (
    { className, variant = 'p', size, color, asChild = false, ...props },
    ref,
  ) => {
    const Comp = asChild
      ? Slot
      : (getElementFromVariant(variant ?? 'p') as React.ElementType)

    return (
      <Comp
        className={cn(
          typographyVariants({ variant, size, colorVariant: color }),
          className,
        )}
        ref={ref}
        {...props}
      />
    )
  },
)

Typography.displayName = 'Typography'

function getElementFromVariant(
  variant: NonNullable<TypographyProps['variant']>,
): React.ElementType {
  switch (variant) {
    case 'h1':
      return 'h1'
    case 'h2':
      return 'h2'
    case 'h3':
      return 'h3'
    case 'h4':
      return 'h4'
    case 'h5':
      return 'h5'
    case 'blockquote':
      return 'blockquote'
    default:
      return 'p'
  }
}

export { Typography, typographyVariants }
