import { test, expect } from "vitest";

/* eslint-disable no-unused-vars */
const testPluginOptions = (runTailwind: (html: string, pluginBlock?: string) => Promise<string>) => {
    test("keeps container gutter styles by default", async () => {
        const css = await runTailwind('<div class="container"></div>');

        expect(css).toContain("--bs-container-gutter-x");
    });

    test("omits container gutter styles with @plugin { generateContainers: false }", async () => {
        const css = await runTailwind(
            '<div class="container"></div><div class="row"></div>',
            "{ generateContainers: false; }",
        );

        expect(css).not.toContain("--bs-container-gutter-x");
        // rows are unaffected
        expect(css).toContain("--bs-row-gutter-x");
    });
};

export default testPluginOptions;
