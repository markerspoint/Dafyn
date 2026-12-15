<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='2.42'/><path d='M8.58 8.58a4.82 4.82 0 0 0 0 6.85M15.42 8.58a4.82 4.82 0 0 1 0 6.85M5.54 5.54a9.16 9.16 0 0 0 0 12.91M18.46 5.54a9.16 9.16 0 0 1 0 12.91'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='2.25'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.81 8.81a4.49 4.49 0 0 0 0 6.38M15.19 8.81a4.49 4.49 0 0 1 0 6.38M5.98 5.98a8.53 8.53 0 0 0 0 12.03M18.02 5.98a8.53 8.53 0 0 1 0 12.03' stroke-width='2.75'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='12' cy='12' r='2.42'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='2.42'/><path d='M8.58 8.58a4.82 4.82 0 0 0 0 6.85M15.42 8.58a4.82 4.82 0 0 1 0 6.85M5.54 5.54a9.16 9.16 0 0 0 0 12.91M18.46 5.54a9.16 9.16 0 0 1 0 12.91'/></g>", "color": "<g fill=\"#0ea5e9\" stroke=\"#0ea5e9\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='2.25'/></g><g fill=\"none\" stroke=\"#0ea5e9\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.81 8.81a4.49 4.49 0 0 0 0 6.38M15.19 8.81a4.49 4.49 0 0 1 0 6.38M5.98 5.98a8.53 8.53 0 0 0 0 12.03M18.02 5.98a8.53 8.53 0 0 1 0 12.03' stroke-width='2.75'/></g>", "tonal": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='2.25'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.81 8.81a4.49 4.49 0 0 0 0 6.38M15.19 8.81a4.49 4.49 0 0 1 0 6.38M5.98 5.98a8.53 8.53 0 0 0 0 12.03M18.02 5.98a8.53 8.53 0 0 1 0 12.03' stroke-width='2.75'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
