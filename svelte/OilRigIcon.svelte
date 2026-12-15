<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.74 7.01a1.42 1.42 0 0 1 1.04 -1.7l2.27 -0.57 1.42 5.48-2.27 0.57a1.42 1.42 0 0 1 -1.7 -1.04z'/><circle cx='17.43' cy='10.7' r='2.36'/><path d='M5.86 7.63 18.61 4.32M18.14 4.56v3.78'/><path d='M8.93 19.67 12.47 6.68 16.01 19.67M3.5 19.67h17M6.57 10.23v9.44'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.74 7.01a1.42 1.42 0 0 1 1.04 -1.7l2.27 -0.57 1.42 5.48-2.27 0.57a1.42 1.42 0 0 1 -1.7 -1.04z'/><circle cx='17.43' cy='10.7' r='2.36'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.86 7.63 18.61 4.32M18.14 4.56v3.78'/><path d='M8.93 19.67 12.47 6.68 16.01 19.67M3.5 19.67h17M6.57 10.23v9.44'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.74 7.01a1.42 1.42 0 0 1 1.04 -1.7l2.27 -0.57 1.42 5.48-2.27 0.57a1.42 1.42 0 0 1 -1.7 -1.04z'/><circle cx='17.43' cy='10.7' r='2.36'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.74 7.01a1.42 1.42 0 0 1 1.04 -1.7l2.27 -0.57 1.42 5.48-2.27 0.57a1.42 1.42 0 0 1 -1.7 -1.04z'/><circle cx='17.43' cy='10.7' r='2.36'/><path d='M5.86 7.63 18.61 4.32M18.14 4.56v3.78'/><path d='M8.93 19.67 12.47 6.68 16.01 19.67M3.5 19.67h17M6.57 10.23v9.44'/></g>", "color": "<g fill=\"#8b5cf6\" stroke=\"#8b5cf6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.74 7.01a1.42 1.42 0 0 1 1.04 -1.7l2.27 -0.57 1.42 5.48-2.27 0.57a1.42 1.42 0 0 1 -1.7 -1.04z'/><circle cx='17.43' cy='10.7' r='2.36'/></g><g fill=\"none\" stroke=\"#8b5cf6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.86 7.63 18.61 4.32M18.14 4.56v3.78'/><path d='M8.93 19.67 12.47 6.68 16.01 19.67M3.5 19.67h17M6.57 10.23v9.44'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
