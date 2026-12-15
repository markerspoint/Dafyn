<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.35 2.88V9.14a3.65 3.65 0 0 0 7.3 0V2.88M12 12.79v1.82'/><rect x='10.69' y='14.61' width='2.6' height='6.52' rx='1.31'/><path d='M4.18 4.44a6.25 6.25 0 0 0 0 5.22M19.82 4.44a6.25 6.25 0 0 1 0 5.22'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='10.71' y='14.58' width='2.57' height='6.43' rx='1.29'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.4 3V9.18a3.6 3.6 0 0 0 7.2 0V3M12 12.78v1.8'/><path d='M4.29 4.54a6.17 6.17 0 0 0 0 5.14M19.71 4.54a6.17 6.17 0 0 1 0 5.14'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='10.69' y='14.61' width='2.6' height='6.52' rx='1.31'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.35 2.88V9.14a3.65 3.65 0 0 0 7.3 0V2.88M12 12.79v1.82'/><rect x='10.69' y='14.61' width='2.6' height='6.52' rx='1.31'/><path d='M4.18 4.44a6.25 6.25 0 0 0 0 5.22M19.82 4.44a6.25 6.25 0 0 1 0 5.22'/></g>", "color": "<g fill=\"#3b82f6\" stroke=\"#3b82f6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='10.71' y='14.58' width='2.57' height='6.43' rx='1.29'/></g><g fill=\"none\" stroke=\"#3b82f6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.4 3V9.18a3.6 3.6 0 0 0 7.2 0V3M12 12.78v1.8'/><path d='M4.29 4.54a6.17 6.17 0 0 0 0 5.14M19.71 4.54a6.17 6.17 0 0 1 0 5.14'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
