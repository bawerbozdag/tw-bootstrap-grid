import { test, expect } from "vitest";
import type { ITwBootstrapGridOptions } from "../../../src";

/* eslint-disable no-unused-vars */
const testGeneratorOptions = (runTailwind: (html: string, options?: ITwBootstrapGridOptions) => Promise<string>) => {
    test("omits .container-fluid gutter styles when generateContainers is false", async () => {
        const css = await runTailwind('<div class="container-fluid"></div><div class="row"></div>', {
            generateContainers: false,
        });

        expect(css).not.toContain("--bs-container-gutter-x");
        // rows are unaffected
        expect(css).toContain("--bs-row-gutter-x");
    });

    test("generates container styles when generateContainers is true", async () => {
        const css = await runTailwind('<div class="container-fluid"></div>', { generateContainers: true });

        expect(css).toContain("--bs-container-gutter-x");
    });

    test("global gutters apply to both rows and containers", async () => {
        const css = await runTailwind('<div class="container"></div><div class="row"></div>', {
            gutters: { x: "2rem", y: "1rem" },
        });

        expect(css).toContain("var(--bs-row-gutter-x, var(--bs-global-gutter-x, 2rem))");
        expect(css).toContain("var(--bs-container-gutter-y, var(--bs-global-gutter-y, 1rem))");
    });
};

export default testGeneratorOptions;
