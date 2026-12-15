<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4 20V16.5M9.33 20V12.5M14.67 20h0M20 20h0'/><path d='M14.75 4.25l5 5M19.75 4.25l-5 5'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.25' y='16.5' width='1.5' height='3.5' rx='.75'/><rect x='8.58' y='12.5' width='1.5' height='7.5' rx='.75'/><circle cx='14.67' cy='20' r='.5'/><circle cx='20' cy='20' r='.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14.75 4.25l5 5M19.75 4.25l-5 5' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.25' y='16.5' width='1.5' height='3.5' rx='.75'/><rect x='8.58' y='12.5' width='1.5' height='7.5' rx='.75'/><circle cx='14.67' cy='20' r='.5'/><circle cx='20' cy='20' r='.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4 20V16.5M9.33 20V12.5M14.67 20h0M20 20h0'/><path d='M14.75 4.25l5 5M19.75 4.25l-5 5'/></g>", "color": "<g fill=\"#0ea5e9\" stroke=\"#0ea5e9\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.25' y='16.5' width='1.5' height='3.5' rx='.75'/><rect x='8.58' y='12.5' width='1.5' height='7.5' rx='.75'/><circle cx='14.67' cy='20' r='.5'/><circle cx='20' cy='20' r='.5'/></g><g fill=\"none\" stroke=\"#0ea5e9\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14.75 4.25l5 5M19.75 4.25l-5 5' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
