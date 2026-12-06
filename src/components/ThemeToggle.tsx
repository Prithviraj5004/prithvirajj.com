import { Moon, Sun } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useTheme } from "@/hooks/use-theme"

export function ThemeToggle() {
  const { theme, toggle } = useTheme()
  return (
    <Button
      type="button"
      size="icon"
      onClick={toggle}
      aria-label="Toggle dark mode"
      aria-pressed={theme === "dark"}
    >
      <Moon className="moon" size={20} strokeWidth={2.5} aria-hidden="true" />
      <Sun className="sun" size={20} strokeWidth={2.5} aria-hidden="true" />
    </Button>
  )
}
