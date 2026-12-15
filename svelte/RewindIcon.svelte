<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M19.07 6.58L13.21 10.93Q11.77 12 13.21 13.07L19.07 17.42Q20.5 18.49 20.5 16.69L20.5 7.31Q20.5 5.51 19.07 6.58z'/><path d='M10.08 6.58L4.22 10.93Q2.78 12 4.22 13.07L10.08 17.42Q11.52 18.49 11.52 16.69L11.52 7.31Q11.52 5.51 10.08 6.58z'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M19.07 6.58L13.21 10.93Q11.77 12 13.21 13.07L19.07 17.42Q20.5 18.49 20.5 16.69L20.5 7.31Q20.5 5.51 19.07 6.58z'/><path d='M10.08 6.58L4.22 10.93Q2.78 12 4.22 13.07L10.08 17.42Q11.52 18.49 11.52 16.69L11.52 7.31Q11.52 5.51 10.08 6.58z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M19.07 6.58L13.21 10.93Q11.77 12 13.21 13.07L19.07 17.42Q20.5 18.49 20.5 16.69L20.5 7.31Q20.5 5.51 19.07 6.58z'/><path d='M10.08 6.58L4.22 10.93Q2.78 12 4.22 13.07L10.08 17.42Q11.52 18.49 11.52 16.69L11.52 7.31Q11.52 5.51 10.08 6.58z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M19.07 6.58L13.21 10.93Q11.77 12 13.21 13.07L19.07 17.42Q20.5 18.49 20.5 16.69L20.5 7.31Q20.5 5.51 19.07 6.58z'/><path d='M10.08 6.58L4.22 10.93Q2.78 12 4.22 13.07L10.08 17.42Q11.52 18.49 11.52 16.69L11.52 7.31Q11.52 5.51 10.08 6.58z'/></g>", "color": "<g fill=\"#f97316\" stroke=\"#f97316\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M19.07 6.58L13.21 10.93Q11.77 12 13.21 13.07L19.07 17.42Q20.5 18.49 20.5 16.69L20.5 7.31Q20.5 5.51 19.07 6.58z'/><path d='M10.08 6.58L4.22 10.93Q2.78 12 4.22 13.07L10.08 17.42Q11.52 18.49 11.52 16.69L11.52 7.31Q11.52 5.51 10.08 6.58z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
