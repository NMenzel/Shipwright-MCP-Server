const isDebug = process.env.MCP_DEBUG === "true";

export const logger = {
  info: (msg: string, ...args: unknown[]) => {
    process.stderr.write(`[INFO] ${msg} ${args.map((a) => JSON.stringify(a)).join(" ")}\n`);
  },
  debug: (msg: string, ...args: unknown[]) => {
    if (isDebug) {
      process.stderr.write(`[DEBUG] ${msg} ${args.map((a) => JSON.stringify(a)).join(" ")}\n`);
    }
  },
  error: (msg: string, ...args: unknown[]) => {
    process.stderr.write(`[ERROR] ${msg} ${args.map((a) => JSON.stringify(a)).join(" ")}\n`);
  },
  warn: (msg: string, ...args: unknown[]) => {
    process.stderr.write(`[WARN] ${msg} ${args.map((a) => JSON.stringify(a)).join(" ")}\n`);
  },
};
