// Lets TypeScript understand image imports before `next build` has created next-env.d.ts,
// which is the order CI runs in.
/// <reference types="next/image-types/global" />
