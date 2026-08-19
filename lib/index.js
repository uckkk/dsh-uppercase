import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "大写转换";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "uppercase",
    description: "把文本转全大写。",
    parameters: {"text":{"type":"string","required":true,"description":"文本"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => ({ output: String(a.text).toUpperCase() }))(args),
  }));
}

export { apply, inject, name };
