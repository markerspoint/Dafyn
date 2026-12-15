<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.39' y='3.2' width='3.31' height='8.5' rx='1.65' transform='rotate(-40 7.04 7.45)'/><rect x='3.5' y='17.84' width='17' height='2.36' rx='1.18'/><path d='M9.64 10.05c1.89 0.24 3.54 1.89 4.25 4.01l0.47 1.65'/><path d='M16.72 14.3l1.89 -1.89M17.67 16.66h2.6M11.76 15.24l-1.65 -0.94'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.39' y='3.2' width='3.31' height='8.5' rx='1.65' transform='rotate(-40 7.04 7.45)'/><rect x='3.5' y='17.84' width='17' height='2.36' rx='1.18'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.64 10.05c1.89 0.24 3.54 1.89 4.25 4.01l0.47 1.65'/><path d='M16.72 14.3l1.89 -1.89M17.67 16.66h2.6M11.76 15.24l-1.65 -0.94'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='5.39' y='3.2' width='3.31' height='8.5' rx='1.65' transform='rotate(-40 7.04 7.45)'/><rect x='3.5' y='17.84' width='17' height='2.36' rx='1.18'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.39' y='3.2' width='3.31' height='8.5' rx='1.65' transform='rotate(-40 7.04 7.45)'/><rect x='3.5' y='17.84' width='17' height='2.36' rx='1.18'/><path d='M9.64 10.05c1.89 0.24 3.54 1.89 4.25 4.01l0.47 1.65'/><path d='M16.72 14.3l1.89 -1.89M17.67 16.66h2.6M11.76 15.24l-1.65 -0.94'/></g>", "color": "<g fill=\"#ec4899\" stroke=\"#ec4899\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.39' y='3.2' width='3.31' height='8.5' rx='1.65' transform='rotate(-40 7.04 7.45)'/><rect x='3.5' y='17.84' width='17' height='2.36' rx='1.18'/></g><g fill=\"none\" stroke=\"#ec4899\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.64 10.05c1.89 0.24 3.54 1.89 4.25 4.01l0.47 1.65'/><path d='M16.72 14.3l1.89 -1.89M17.67 16.66h2.6M11.76 15.24l-1.65 -0.94'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
