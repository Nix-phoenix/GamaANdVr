// Simple logger utility
export function getLogger(context: string[]) {
    const prefix = `[${context.join(':')}]`;
    return {
        trace: (msg: string, data?: any) => console.log(prefix, msg, data),
        debug: (msg: string, data?: any) => console.log(prefix, msg, data),
        info: (msg: string, data?: any) => console.log(prefix, msg, data),
        warn: (msg: string, data?: any) => console.warn(prefix, msg, data),
        error: (msg: string, data?: any) => console.error(prefix, msg, data),
        fatal: (msg: string, data?: any) => console.error(prefix, msg, data),
    };
}
