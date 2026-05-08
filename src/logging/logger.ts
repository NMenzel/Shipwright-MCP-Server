const isDebug = process.env.MCP_DEBUG === "true";

export const logger = {
  info: (msg: string, ...args: unknown[]) => {
    const s = args.length > 0 ? ` ${args.map((a) => JSON.stringify(a)).join(" ")}` : "";
    process.stderr.write(`[INFO] ${msg}${s}\n`);
  },
  debug: (msg: string, ...args: unknown[]) => {
    if (isDebug) {
      const s = args.length > 0 ? ` ${args.map((a) => JSON.stringify(a)).join(" ")}` : "";
      process.stderr.write(`[DEBUG] ${msg}${s}\n`);
    }
  },
  error: (msg: string, ...args: unknown[]) => {
    const s = args.length > 0 ? ` ${args.map((a) => JSON.stringify(a)).join(" ")}` : "";
    process.stderr.write(`[ERROR] ${msg}${s}\n`);
  },
  warn: (msg: string, ...args: unknown[]) => {
    const s = args.length > 0 ? ` ${args.map((a) => JSON.stringify(a)).join(" ")}` : "";
    process.stderr.write(`[WARN] ${msg}${s}\n`);
  },
};
