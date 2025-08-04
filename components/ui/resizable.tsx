"use client"
import {
  PanelGroup as ReactResizablePanelGroup,
  type PanelGroupProps as ReactResizablePanelGroupProps,
  Panel as ReactResizablePanel,
  PanelResizeHandle as ReactResizableHandle,
  type PanelResizeHandleProps as ReactResizableHandleProps,
} from "react-resizable-panels"

import { cn } from "@/lib/utils"

const ResizablePanelGroup = ({ className, ...props }: ReactResizablePanelGroupProps) => (
  <ReactResizablePanelGroup
    className={cn("flex h-full w-full data-[panel-group-direction=vertical]:flex-col", className)}
    {...props}
  />
)

const ResizablePanel = ReactResizablePanel

const ResizableHandle = ({
  className,
  withHandle,
  children,
  ...props
}: ReactResizableHandleProps & { withHandle?: boolean }) => (
  <ReactResizableHandle
    className={cn(
      "relative flex w-px items-center justify-center bg-border after:absolute after:inset-y-0 after:left-1/2 after:w-1 data-[panel-group-direction=vertical]:h-px data-[panel-group-direction=vertical]:w-full data-[panel-group-direction=vertical]:after:left-0 data-[panel-group-direction=vertical]:after:h-1 data-[panel-group-direction=vertical]:after:w-full after:bg-primary data-[panel-group-direction=vertical]:after:-translate-y-1/2 after:-translate-x-1/2 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring focus-visible:ring-offset-1",
      className,
    )}
    {...props}
  >
    {withHandle && (
      <div className="z-10 flex h-4 w-4 items-center justify-center rounded-full border bg-background">{children}</div>
    )}
  </ReactResizableHandle>
)

export { ResizablePanelGroup, ResizablePanel, ResizableHandle }
