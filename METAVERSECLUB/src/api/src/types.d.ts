declare module 'express' {
  export function express(): any;
  export default function(): any;
}

declare module 'swagger-ui-express' {
  export const serve: any;
  export const setup: (doc: any) => any;
  export default { serve, setup };
}

declare module 'yamljs' {
  export function load(filePath: string): any;
  export default { load };
}
