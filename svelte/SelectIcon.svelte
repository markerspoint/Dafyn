<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.88 7.71V6.63A3.76 3.76 0 0 1 6.63 2.88h1.07M16.29 2.88h1.07A3.76 3.76 0 0 1 21.12 6.63v1.07M7.71 21.12H6.63A3.76 3.76 0 0 1 2.88 17.37v-1.07M10.93 2.88h2.15M2.88 10.93v2.15'/><path d='M11.73 11.73l9.39 3.49-4.03 1.88-1.88 4.03z'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.75 11.75l8.75 3.25-3.75 1.75-1.75 3.75z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 8V7A3.5 3.5 0 0 1 7 3.5h1M16 3.5h1A3.5 3.5 0 0 1 20.5 7v1M8 20.5H7A3.5 3.5 0 0 1 3.5 17v-1M11 3.5h2M3.5 11v2'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M11.73 11.73l9.39 3.49-4.03 1.88-1.88 4.03z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.88 7.71V6.63A3.76 3.76 0 0 1 6.63 2.88h1.07M16.29 2.88h1.07A3.76 3.76 0 0 1 21.12 6.63v1.07M7.71 21.12H6.63A3.76 3.76 0 0 1 2.88 17.37v-1.07M10.93 2.88h2.15M2.88 10.93v2.15'/><path d='M11.73 11.73l9.39 3.49-4.03 1.88-1.88 4.03z'/></g>", "color": "<g fill=\"#f97316\" stroke=\"#f97316\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.75 11.75l8.75 3.25-3.75 1.75-1.75 3.75z'/></g><g fill=\"none\" stroke=\"#f97316\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 8V7A3.5 3.5 0 0 1 7 3.5h1M16 3.5h1A3.5 3.5 0 0 1 20.5 7v1M8 20.5H7A3.5 3.5 0 0 1 3.5 17v-1M11 3.5h2M3.5 11v2'/></g>", "tonal": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.75 11.75l8.75 3.25-3.75 1.75-1.75 3.75z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 8V7A3.5 3.5 0 0 1 7 3.5h1M16 3.5h1A3.5 3.5 0 0 1 20.5 7v1M8 20.5H7A3.5 3.5 0 0 1 3.5 17v-1M11 3.5h2M3.5 11v2'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
