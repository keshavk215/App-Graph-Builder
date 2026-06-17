import { useQueryClient } from "@tanstack/react-query"
import { setGraphFailure } from "@/lib/mockApi"

export function GraphErrorToggle() {
  const queryClient = useQueryClient()
  return (
    <label className="flex items-center gap-2 px-4 py-2 text-xs text-muted-foreground">
      <input
        type="checkbox"
        onChange={(e) => {
          setGraphFailure(e.target.checked)
          queryClient.invalidateQueries({ queryKey: ["graph"] })
        }}
      />
      Simulate graph error
    </label>
  )
}