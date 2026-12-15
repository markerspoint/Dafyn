<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path transform='rotate(45 11.82 11.48)' d='M6.82 7.98v7a4.75 4.75 0 0 0 9.5 0V5.98a2.38 2.38 0 0 0 -4.75 0V14.48'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path transform='rotate(45 11.82 11.48)' d='M6.07 7.98V14.98A5.5 5.5 0 0 0 17.07 14.98V5.98A3.12 3.12 0 0 0 10.82 5.98V14.48A0.75 0.75 0 0 0 12.32 14.48V5.98A1.62 1.62 0 0 1 15.57 5.98V14.98A4 4 0 0 1 7.57 14.98V7.98A0.75 0.75 0 0 0 6.07 7.98z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path transform='rotate(45 11.82 11.48)' d='M6.07 7.98V14.98A5.5 5.5 0 0 0 17.07 14.98V5.98A3.12 3.12 0 0 0 10.82 5.98V14.48A0.75 0.75 0 0 0 12.32 14.48V5.98A1.62 1.62 0 0 1 15.57 5.98V14.98A4 4 0 0 1 7.57 14.98V7.98A0.75 0.75 0 0 0 6.07 7.98z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path transform='rotate(45 11.82 11.48)' d='M6.82 7.98v7a4.75 4.75 0 0 0 9.5 0V5.98a2.38 2.38 0 0 0 -4.75 0V14.48'/></g>", "color": "<g fill=\"#3b82f6\" stroke=\"#3b82f6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path transform='rotate(45 11.82 11.48)' d='M6.07 7.98V14.98A5.5 5.5 0 0 0 17.07 14.98V5.98A3.12 3.12 0 0 0 10.82 5.98V14.48A0.75 0.75 0 0 0 12.32 14.48V5.98A1.62 1.62 0 0 1 15.57 5.98V14.98A4 4 0 0 1 7.57 14.98V7.98A0.75 0.75 0 0 0 6.07 7.98z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
