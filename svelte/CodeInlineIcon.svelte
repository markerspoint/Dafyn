<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.44 6.93 2.88 12l4.56 5.07M16.56 6.93 21.12 12l-4.56 5.07'/><path d='M13.52 4.9 10.48 19.1'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.75 7.28 3.5 12l4.25 4.72M16.25 7.28 20.5 12l-4.25 4.72' fill='none' stroke-width='3'/><path d='M13.42 5.39 10.58 18.61' fill='none' stroke-width='3'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M7.44 6.93 2.88 12l4.56 5.07M16.56 6.93 21.12 12l-4.56 5.07' fill='none' stroke-width='3'/><path d='M13.52 4.9 10.48 19.1' fill='none' stroke-width='3'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.44 6.93 2.88 12l4.56 5.07M16.56 6.93 21.12 12l-4.56 5.07'/><path d='M13.52 4.9 10.48 19.1'/></g>", "color": "<g fill=\"#3b82f6\" stroke=\"#3b82f6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.75 7.28 3.5 12l4.25 4.72M16.25 7.28 20.5 12l-4.25 4.72' fill='none' stroke-width='3'/><path d='M13.42 5.39 10.58 18.61' fill='none' stroke-width='3'/></g>", "tonal": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.75 7.28 3.5 12l4.25 4.72M16.25 7.28 20.5 12l-4.25 4.72' fill='none' stroke-width='3'/><path d='M13.42 5.39 10.58 18.61' fill='none' stroke-width='3'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
