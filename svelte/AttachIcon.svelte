<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path transform='rotate(45 11.81 11.44)' d='M6.44 7.68v7.51a5.1 5.1 0 0 0 10.2 0V5.54a2.55 2.55 0 0 0 -5.1 0V14.66'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path transform='rotate(45 11.82 11.48)' d='M6.07 7.98V14.98A5.5 5.5 0 0 0 17.07 14.98V5.98A3.12 3.12 0 0 0 10.82 5.98V14.48A0.75 0.75 0 0 0 12.32 14.48V5.98A1.62 1.62 0 0 1 15.57 5.98V14.98A4 4 0 0 1 7.57 14.98V7.98A0.75 0.75 0 0 0 6.07 7.98z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path transform='rotate(45 11.81 11.44)' d='M5.63 7.68V15.2A5.9 5.9 0 0 0 17.44 15.2V5.54A3.35 3.35 0 0 0 10.73 5.54V14.66A0.81 0.81 0 0 0 12.34 14.66V5.54A1.74 1.74 0 0 1 15.83 5.54V15.2A4.29 4.29 0 0 1 7.24 15.2V7.68A0.81 0.81 0 0 0 5.63 7.68z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path transform='rotate(45 11.81 11.44)' d='M6.44 7.68v7.51a5.1 5.1 0 0 0 10.2 0V5.54a2.55 2.55 0 0 0 -5.1 0V14.66'/></g>", "color": "<g fill=\"#3b82f6\" stroke=\"#3b82f6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path transform='rotate(45 11.82 11.48)' d='M6.07 7.98V14.98A5.5 5.5 0 0 0 17.07 14.98V5.98A3.12 3.12 0 0 0 10.82 5.98V14.48A0.75 0.75 0 0 0 12.32 14.48V5.98A1.62 1.62 0 0 1 15.57 5.98V14.98A4 4 0 0 1 7.57 14.98V7.98A0.75 0.75 0 0 0 6.07 7.98z'/></g>", "tonal": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path transform='rotate(45 11.82 11.48)' d='M6.07 7.98V14.98A5.5 5.5 0 0 0 17.07 14.98V5.98A3.12 3.12 0 0 0 10.82 5.98V14.48A0.75 0.75 0 0 0 12.32 14.48V5.98A1.62 1.62 0 0 1 15.57 5.98V14.98A4 4 0 0 1 7.57 14.98V7.98A0.75 0.75 0 0 0 6.07 7.98z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
