"""Builds the framework packages from the same drawings as the React components:

    vue/      Vue 3 components          import { HomeIcon } from 'dafyn/vue'
    svelte/   Svelte 4 and 5 components import { HomeIcon } from 'dafyn/svelte'
    web/      a <dafyn-icon> web component for Angular, Solid, Lit, Astro and plain HTML,
              plus toSvg() for anything else
"""

from __future__ import annotations

import json
import shutil
from pathlib import Path

ESCAPE = """const escape = (text) =>
    String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
"""

VUE_CREATE = """import * as Vue from 'vue';

""" + ESCAPE + """
let counter = 0;

/**
 * Makes a Dafyn icon component for Vue 3 from its three drawings. Props: variant
 * ('line', 'solid', 'duo', 'color' or 'tonal'), size (24 by default) and title (names it for screen readers).
 */
export default function createIcon(name, drawings) {
    return Vue.defineComponent({
        name,
        props: {
            variant: { type: String, default: 'line' },
            size: { type: [Number, String], default: 24 },
            title: { type: String, default: undefined },
        },
        setup(props) {
            // Each icon on the page names its own mask, so solid icons never share cut-outs.
            const id = 'dafyn' + String(Vue.useId ? Vue.useId() : 'v' + ++counter).replace(/[^a-zA-Z0-9_-]/g, '');

            return () =>
                Vue.h('svg', {
                    xmlns: 'http://www.w3.org/2000/svg',
                    width: props.size,
                    height: props.size,
                    viewBox: '0 0 24 24',
                    role: props.title ? 'img' : undefined,
                    'aria-hidden': props.title ? undefined : 'true',
                    focusable: 'false',
                    innerHTML:
                        (props.title ? '<title>' + escape(props.title) + '</title>' : '') +
                        (drawings[props.variant] ?? drawings.line).split('MASK').join(id),
                });
        },
    });
}
"""

VUE_TYPES = """import type { DefineComponent } from 'vue';

export type DafynVariant = 'line' | 'solid' | 'duo' | 'color' | 'tonal';

export type DafynIconProps = {
    /** 'line' (default), 'solid', 'duo' (two-tone), 'color' (full colour) or 'tonal' (soft, one colour). */
    variant?: DafynVariant;
    /** Width and height; 24 by default. */
    size?: number | string;
    /** A name read by screen readers; without it the icon is hidden from them. */
    title?: string;
};

export type DafynIcon = DefineComponent<DafynIconProps>;
"""

SVELTE_ID = ESCAPE + """
let counter = 0;

/** A mask name of its own for each icon on the page. */
export const nextId = () => 'dafyn-s' + ++counter;

export { escape };
"""

SVELTE_TYPES = """import type { SvelteComponent } from 'svelte';
import type { SVGAttributes } from 'svelte/elements';

export type DafynVariant = 'line' | 'solid' | 'duo' | 'color' | 'tonal';

export type DafynIconProps = SVGAttributes<SVGSVGElement> & {
    /** 'line' (default), 'solid', 'duo' (two-tone), 'color' (full colour) or 'tonal' (soft, one colour). */
    variant?: DafynVariant;
    /** Width and height; 24 by default. */
    size?: number | string;
    /** A name read by screen readers; without it the icon is hidden from them. */
    title?: string;
};

export class DafynIcon extends SvelteComponent<DafynIconProps> {}
"""

WEB_ELEMENT = ESCAPE + """
const drawingsByName = new Map();
let counter = 0;

/** The SVG markup of an icon, for any framework or none. */
export function toSvg(drawings, { variant = 'line', size = 24, title, id } = {}) {
    const mask = id ?? 'dafyn-t' + ++counter;

    return (
        `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24"` +
        (title ? ' role="img"' : ' aria-hidden="true"') +
        ' focusable="false">' +
        (title ? '<title>' + escape(title) + '</title>' : '') +
        (drawings[variant] ?? drawings.line).split('MASK').join(mask) +
        '</svg>'
    );
}

const Base = typeof HTMLElement === 'undefined' ? class {} : HTMLElement;

/**
 * <dafyn-icon name="home" variant="solid" size="24" label="Home"></dafyn-icon>
 * Works in Angular, Solid, Lit, Astro, Vue, Svelte and plain HTML. Import the icons you use
 * (dafyn/web/home) or all of them (dafyn/web/all) before the element shows them.
 */
export class DafynIconElement extends Base {
    static get observedAttributes() {
        return ['name', 'variant', 'size', 'label'];
    }

    connectedCallback() {
        this.render();
    }

    attributeChangedCallback() {
        this.render();
    }

    render() {
        const drawings = drawingsByName.get(this.getAttribute('name'));
        if (!drawings || !this.isConnected) {
            return;
        }
        this.maskId ??= 'dafyn-w' + ++counter;
        this.style.display ||= 'inline-flex';
        this.style.lineHeight ||= '0';
        this.innerHTML = toSvg(drawings, {
            variant: this.getAttribute('variant') ?? 'line',
            size: this.getAttribute('size') ?? 24,
            title: this.getAttribute('label') ?? undefined,
            id: this.maskId,
        });
    }
}

/** Makes an icon known to <dafyn-icon>; each dafyn/web/<name> module calls this. */
export function register(name, drawings) {
    drawingsByName.set(name, drawings);
    if (typeof document !== 'undefined') {
        document.querySelectorAll(`dafyn-icon[name="${name}"]`).forEach((element) => element.render?.());
    }
}

if (typeof customElements !== 'undefined' && !customElements.get('dafyn-icon')) {
    customElements.define('dafyn-icon', DafynIconElement);
}
"""

WEB_TYPES = """export type DafynVariant = 'line' | 'solid' | 'duo' | 'color' | 'tonal';
export type DafynDrawings = Record<DafynVariant, string>;

export declare function toSvg(
    drawings: DafynDrawings,
    options?: { variant?: DafynVariant; size?: number | string; title?: string; id?: string },
): string;

export declare function register(name: string, drawings: DafynDrawings): void;

export declare class DafynIconElement extends HTMLElement {
    render(): void;
}

declare global {
    interface HTMLElementTagNameMap {
        'dafyn-icon': DafynIconElement;
    }
}
"""


def build(root: Path, icons: list[tuple[str, str, dict[str, str]]]) -> None:
    """icons: (kebab name, Component name, {style: inner markup with MASK})."""
    for folder in ("vue", "svelte", "web"):
        shutil.rmtree(root / folder, ignore_errors=True)
        (root / folder).mkdir()
    (root / "web" / "icons").mkdir()

    # Vue
    (root / "vue" / "create-icon.js").write_text(VUE_CREATE)
    (root / "vue" / "types.d.ts").write_text(VUE_TYPES)
    vue_index, vue_dts = [], ["export type { DafynIcon, DafynIconProps, DafynVariant } from './types';"]
    for name, component, drawings in icons:
        (root / "vue" / f"{component}.js").write_text(
            f"import createIcon from './create-icon.js';\n\nexport default createIcon('{component}', {json.dumps(drawings)});\n"
        )
        vue_index.append(f"export {{ default as {component} }} from './{component}.js';")
        vue_dts.append(f"export declare const {component}: import('./types').DafynIcon;")
    (root / "vue" / "index.js").write_text("\n".join(vue_index) + "\n")
    (root / "vue" / "index.d.ts").write_text("\n".join(vue_dts) + "\n")

    # Svelte: legacy-mode components, which Svelte 4 and Svelte 5 both compile.
    (root / "svelte" / "id.js").write_text(SVELTE_ID)
    (root / "svelte" / "types.d.ts").write_text(SVELTE_TYPES)
    svelte_index, svelte_dts = [], ["export type { DafynIconProps, DafynVariant } from './types';"]
    for name, component, drawings in icons:
        (root / "svelte" / f"{component}.svelte").write_text(
            "<script>\n"
            "    import { escape, nextId } from './id.js';\n\n"
            "    export let variant = 'line';\n"
            "    export let size = 24;\n"
            "    export let title = undefined;\n\n"
            f"    const drawings = {json.dumps(drawings)};\n"
            "    const id = nextId();\n\n"
            "    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);\n"
            "</script>\n\n"
            '<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" '
            "role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable=\"false\" {...$$restProps}>{@html markup}</svg>\n"
        )
        svelte_index.append(f"export {{ default as {component} }} from './{component}.svelte';")
        svelte_dts.append(f"export declare const {component}: typeof import('./types').DafynIcon;")
    (root / "svelte" / "index.js").write_text("\n".join(svelte_index) + "\n")
    (root / "svelte" / "index.d.ts").write_text("\n".join(svelte_dts) + "\n")

    # Web component and plain JS
    (root / "web" / "element.js").write_text(WEB_ELEMENT)
    (root / "web" / "element.d.ts").write_text(WEB_TYPES)
    all_js = ["export * from './element.js';"]
    for name, component, drawings in icons:
        (root / "web" / "icons" / f"{name}.js").write_text(
            "import { register } from '../element.js';\n\n"
            f"const drawings = {json.dumps(drawings)};\n\n"
            f"register('{name}', drawings);\n\nexport default drawings;\n"
        )
        (root / "web" / "icons" / f"{name}.d.ts").write_text(
            "declare const drawings: import('../element').DafynDrawings;\nexport default drawings;\n"
        )
        all_js.append(f"import './icons/{name}.js';")
    (root / "web" / "all.js").write_text("\n".join(all_js) + "\n")
    (root / "web" / "all.d.ts").write_text("export * from './element';\n")
