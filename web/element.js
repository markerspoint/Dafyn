const escape = (text) =>
    String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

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
