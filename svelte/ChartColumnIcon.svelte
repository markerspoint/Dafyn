<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 20h17'/><rect x='4.5' y='10.5' width='3' height='6.5' rx='1.5'/><rect x='10.5' y='4' width='3' height='13' rx='1.5'/><rect x='16.5' y='7.5' width='3' height='9.5' rx='1.5'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.5' y='10.5' width='3' height='6.5' rx='1.5'/><rect x='10.5' y='4' width='3' height='13' rx='1.5'/><rect x='16.5' y='7.5' width='3' height='9.5' rx='1.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 20h17' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='4.5' y='10.5' width='3' height='6.5' rx='1.5'/><rect x='10.5' y='4' width='3' height='13' rx='1.5'/><rect x='16.5' y='7.5' width='3' height='9.5' rx='1.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 20h17'/><rect x='4.5' y='10.5' width='3' height='6.5' rx='1.5'/><rect x='10.5' y='4' width='3' height='13' rx='1.5'/><rect x='16.5' y='7.5' width='3' height='9.5' rx='1.5'/></g>", "color": "<g fill=\"#0ea5e9\" stroke=\"#0ea5e9\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.5' y='10.5' width='3' height='6.5' rx='1.5'/><rect x='10.5' y='4' width='3' height='13' rx='1.5'/><rect x='16.5' y='7.5' width='3' height='9.5' rx='1.5'/></g><g fill=\"none\" stroke=\"#0ea5e9\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 20h17' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
