import {defineConfig} from "tsup";

export default defineConfig({
    entry: ["src/index.ts"],
    format: ["cjs", "esm"],
    target: "es2022",
    dts: true,
    shims: true,
    skipNodeModulesBundle: true,
    clean: true
})