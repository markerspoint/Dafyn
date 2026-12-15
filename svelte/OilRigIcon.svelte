<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.13 6.64a1.52 1.52 0 0 1 1.12 -1.82l2.44 -0.61 1.52 5.88-2.44 0.61a1.52 1.52 0 0 1 -1.82 -1.12z'/><circle cx='17.83' cy='10.6' r='2.53'/><path d='M5.41 7.31 19.1 3.76M18.59 4.01v4.06'/><path d='M8.7 20.23 12.5 6.29 16.3 20.23M2.88 20.23h18.25M6.17 10.1v10.13'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.74 7.01a1.42 1.42 0 0 1 1.04 -1.7l2.27 -0.57 1.42 5.48-2.27 0.57a1.42 1.42 0 0 1 -1.7 -1.04z'/><circle cx='17.43' cy='10.7' r='2.36'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.86 7.63 18.61 4.32M18.14 4.56v3.78'/><path d='M8.93 19.67 12.47 6.68 16.01 19.67M3.5 19.67h17M6.57 10.23v9.44'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.13 6.64a1.52 1.52 0 0 1 1.12 -1.82l2.44 -0.61 1.52 5.88-2.44 0.61a1.52 1.52 0 0 1 -1.82 -1.12z'/><circle cx='17.83' cy='10.6' r='2.53'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.13 6.64a1.52 1.52 0 0 1 1.12 -1.82l2.44 -0.61 1.52 5.88-2.44 0.61a1.52 1.52 0 0 1 -1.82 -1.12z'/><circle cx='17.83' cy='10.6' r='2.53'/><path d='M5.41 7.31 19.1 3.76M18.59 4.01v4.06'/><path d='M8.7 20.23 12.5 6.29 16.3 20.23M2.88 20.23h18.25M6.17 10.1v10.13'/></g>", "color": "<g fill=\"#8b5cf6\" stroke=\"#8b5cf6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.74 7.01a1.42 1.42 0 0 1 1.04 -1.7l2.27 -0.57 1.42 5.48-2.27 0.57a1.42 1.42 0 0 1 -1.7 -1.04z'/><circle cx='17.43' cy='10.7' r='2.36'/></g><g fill=\"none\" stroke=\"#8b5cf6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.86 7.63 18.61 4.32M18.14 4.56v3.78'/><path d='M8.93 19.67 12.47 6.68 16.01 19.67M3.5 19.67h17M6.57 10.23v9.44'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
