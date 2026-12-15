<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.19 6.57L10.06 10.93Q11.5 12 10.06 13.07L4.19 17.43Q2.75 18.5 2.75 16.7L2.75 7.3Q2.75 5.5 4.19 6.57z'/><path d='M13.19 6.57L19.06 10.93Q20.5 12 19.06 13.07L13.19 17.43Q11.75 18.5 11.75 16.7L11.75 7.3Q11.75 5.5 13.19 6.57z'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.19 6.57L10.06 10.93Q11.5 12 10.06 13.07L4.19 17.43Q2.75 18.5 2.75 16.7L2.75 7.3Q2.75 5.5 4.19 6.57z'/><path d='M13.19 6.57L19.06 10.93Q20.5 12 19.06 13.07L13.19 17.43Q11.75 18.5 11.75 16.7L11.75 7.3Q11.75 5.5 13.19 6.57z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M4.19 6.57L10.06 10.93Q11.5 12 10.06 13.07L4.19 17.43Q2.75 18.5 2.75 16.7L2.75 7.3Q2.75 5.5 4.19 6.57z'/><path d='M13.19 6.57L19.06 10.93Q20.5 12 19.06 13.07L13.19 17.43Q11.75 18.5 11.75 16.7L11.75 7.3Q11.75 5.5 13.19 6.57z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.19 6.57L10.06 10.93Q11.5 12 10.06 13.07L4.19 17.43Q2.75 18.5 2.75 16.7L2.75 7.3Q2.75 5.5 4.19 6.57z'/><path d='M13.19 6.57L19.06 10.93Q20.5 12 19.06 13.07L13.19 17.43Q11.75 18.5 11.75 16.7L11.75 7.3Q11.75 5.5 13.19 6.57z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
