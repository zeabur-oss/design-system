import { expect, mock, test } from "bun:test"
import { ToggleGroup } from "./toggle-group"

test("only multiple choice allows the last segment to be cleared", () => {
  for (const multiple of [false, true]) {
    const cancel = mock(() => {})
    const onValueChange = mock(() => {})
    const group = ToggleGroup({ defaultValue: ["a"], multiple, onValueChange })
    group.props.onValueChange([], { cancel })
    expect(cancel).toHaveBeenCalledTimes(multiple ? 0 : 1)
    expect(onValueChange).toHaveBeenCalledTimes(multiple ? 1 : 0)
    group.props.onValueChange(["b"], { cancel })
    expect(onValueChange).toHaveBeenCalledTimes(multiple ? 2 : 1)
  }
})
