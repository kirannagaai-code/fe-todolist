import { Toaster as Sonner } from 'sonner'
import type { ToasterProps } from 'sonner'
import { useThemeStore } from '../../lib/themeStore'

export type ToasterComponentProps = Omit<ToasterProps, 'theme'>

export function Toaster(props: ToasterComponentProps) {
  const theme = useThemeStore((state) => state.theme)
  return (
    <Sonner
      theme={theme === 'dark' ? 'dark' : 'light'}
      richColors
      position="bottom-right"
      {...props}
    />
  )
}
