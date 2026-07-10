import { FlatCompat } from "@eslint/eslintrc";
import js from "@eslint/js";
import { dirname } from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(
    import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
    baseDirectory: __dirname,
    recommendedConfig: js.configs.recommended,
});

const legacyConfig = compat.extends("next/core-web-vitals", "next/typescript");

const sanitizedConfig = legacyConfig.map((config) => {
    if (config.plugins && config.plugins.react) {

        const { react, ...restPlugins } = config.plugins;
        return {
            ...config,
            plugins: restPlugins,
        };
    }
    return config;
});

const eslintConfig = [{
        ignores: [".next/**", "node_modules/**", "coverage/**", "dist/**"],
    },

    ...sanitizedConfig,
];

export default eslintConfig;