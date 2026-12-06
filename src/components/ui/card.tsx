import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cn } from "@/lib/utils"

interface CardProps extends React.ComponentProps<"div"> {
  asChild?: boolean
}

function Card({ className, asChild = false, ...props }: CardProps) {
  const Comp = asChild ? Slot : "div"
  return <Comp data-slot="card" className={cn("card", className)} {...props} />
}

export { Card }
