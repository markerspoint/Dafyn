<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.27 15.39 12 2.88l5.73 12.52M8.24 10.96h7.5'/><rect x='3.13' y='18.26' width='17.72' height='2.87' rx='1.44'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.66 15.16 12 3.5l5.34 11.66M8.5 11.03h6.99' fill='none' stroke-width='3'/><rect x='3.74' y='17.83' width='16.51' height='2.67' rx='1.34'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M6.27 15.39 12 2.88l5.73 12.52M8.24 10.96h7.5' fill='none' stroke-width='3'/><rect x='3.13' y='18.26' width='17.72' height='2.87' rx='1.44'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.27 15.39 12 2.88l5.73 12.52M8.24 10.96h7.5'/><rect x='3.13' y='18.26' width='17.72' height='2.87' rx='1.44'/></g>", "color": "<g fill=\"#3b82f6\" stroke=\"#3b82f6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.66 15.16 12 3.5l5.34 11.66M8.5 11.03h6.99' fill='none' stroke-width='3'/><rect x='3.74' y='17.83' width='16.51' height='2.67' rx='1.34'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
