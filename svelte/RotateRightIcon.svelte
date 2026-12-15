<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M16.23 5.75Q16.96 6.27 16.23 6.78L12.47 9.47Q11.75 9.98 11.75 9.09L11.75 3.43Q11.75 2.54 12.47 3.06Z'/><path d='M11.51 6.27A7.44 7.44 0 1 0 18.74 10.56'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M15.94 6.18Q16.62 6.66 15.94 7.14L12.44 9.64Q11.77 10.12 11.77 9.29L11.77 4.02Q11.77 3.19 12.44 3.67Z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.54 6.66A6.93 6.93 0 1 0 18.28 10.66'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M16.23 5.75Q16.96 6.27 16.23 6.78L12.47 9.47Q11.75 9.98 11.75 9.09L11.75 3.43Q11.75 2.54 12.47 3.06Z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M16.23 5.75Q16.96 6.27 16.23 6.78L12.47 9.47Q11.75 9.98 11.75 9.09L11.75 3.43Q11.75 2.54 12.47 3.06Z'/><path d='M11.51 6.27A7.44 7.44 0 1 0 18.74 10.56'/></g>", "color": "<g fill=\"#ef4444\" stroke=\"#ef4444\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M15.94 6.18Q16.62 6.66 15.94 7.14L12.44 9.64Q11.77 10.12 11.77 9.29L11.77 4.02Q11.77 3.19 12.44 3.67Z'/></g><g fill=\"none\" stroke=\"#ef4444\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.54 6.66A6.93 6.93 0 1 0 18.28 10.66'/></g>", "tonal": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M15.94 6.18Q16.62 6.66 15.94 7.14L12.44 9.64Q11.77 10.12 11.77 9.29L11.77 4.02Q11.77 3.19 12.44 3.67Z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.54 6.66A6.93 6.93 0 1 0 18.28 10.66'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
