<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M19.54 12.21A7.54 7.54 0 1 1 17.33 6.88M17.65 4.25V7.19h-2.93'/><rect x='9.49' y='11.79' width='5.02' height='4.19' rx='1.26'/><path d='M10.53 11.79v-1.05a1.47 1.47 0 0 1 2.93 0v1.05'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='9.09' y='11.76' width='5.83' height='4.87' rx='1.46'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M20.76 12.24A8.76 8.76 0 1 1 18.19 6.05M18.56 3V6.41h-3.4'/><path d='M10.29 11.76v-1.22a1.71 1.71 0 0 1 3.4 0v1.22'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='9.49' y='11.79' width='5.02' height='4.19' rx='1.26'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M19.54 12.21A7.54 7.54 0 1 1 17.33 6.88M17.65 4.25V7.19h-2.93'/><rect x='9.49' y='11.79' width='5.02' height='4.19' rx='1.26'/><path d='M10.53 11.79v-1.05a1.47 1.47 0 0 1 2.93 0v1.05'/></g>", "color": "<g fill=\"#ef4444\" stroke=\"#ef4444\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='9.09' y='11.76' width='5.83' height='4.87' rx='1.46'/></g><g fill=\"none\" stroke=\"#ef4444\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M20.76 12.24A8.76 8.76 0 1 1 18.19 6.05M18.56 3V6.41h-3.4'/><path d='M10.29 11.76v-1.22a1.71 1.71 0 0 1 3.4 0v1.22'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
