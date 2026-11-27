// TypeScript 6 checks side-effect imports. Next.js declares CSS in next-env.d.ts,
// which is generated and not committed, so CI's type check would not see it.
declare module "*.css" {}
