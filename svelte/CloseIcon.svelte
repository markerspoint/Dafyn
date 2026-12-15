<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.83 5.83l12.35 12.35M18.17 5.83l-12.35 12.35'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path transform='rotate(45 12 12)' d='M9.75 5a2.25 2.25 0 0 1 4.5 0v4.75H19a2.25 2.25 0 0 1 0 4.5h-4.75V19a2.25 2.25 0 0 1-4.5 0v-4.75H5a2.25 2.25 0 0 1 0-4.5h4.75z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path transform='rotate(45 12 12)' d='M9.58 4.49a2.42 2.42 0 0 1 4.83 0v5.1H19.51a2.42 2.42 0 0 1 0 4.83h-5.1V19.51a2.42 2.42 0 0 1 -4.83 0v-5.1H4.49a2.42 2.42 0 0 1 0 -4.83h5.1z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.83 5.83l12.35 12.35M18.17 5.83l-12.35 12.35'/></g>", "color": "<g fill=\"#22c55e\" stroke=\"#22c55e\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path transform='rotate(45 12 12)' d='M9.75 5a2.25 2.25 0 0 1 4.5 0v4.75H19a2.25 2.25 0 0 1 0 4.5h-4.75V19a2.25 2.25 0 0 1-4.5 0v-4.75H5a2.25 2.25 0 0 1 0-4.5h4.75z'/></g>", "tonal": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path transform='rotate(45 12 12)' d='M9.75 5a2.25 2.25 0 0 1 4.5 0v4.75H19a2.25 2.25 0 0 1 0 4.5h-4.75V19a2.25 2.25 0 0 1-4.5 0v-4.75H5a2.25 2.25 0 0 1 0-4.5h4.75z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
