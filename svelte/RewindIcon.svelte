<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M19.81 6.57L13.94 10.93Q12.5 12 13.94 13.07L19.81 17.43Q21.25 18.5 21.25 16.7L21.25 7.3Q21.25 5.5 19.81 6.57z'/><path d='M10.81 6.57L4.94 10.93Q3.5 12 4.94 13.07L10.81 17.43Q12.25 18.5 12.25 16.7L12.25 7.3Q12.25 5.5 10.81 6.57z'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M19.81 6.57L13.94 10.93Q12.5 12 13.94 13.07L19.81 17.43Q21.25 18.5 21.25 16.7L21.25 7.3Q21.25 5.5 19.81 6.57z'/><path d='M10.81 6.57L4.94 10.93Q3.5 12 4.94 13.07L10.81 17.43Q12.25 18.5 12.25 16.7L12.25 7.3Q12.25 5.5 10.81 6.57z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M19.81 6.57L13.94 10.93Q12.5 12 13.94 13.07L19.81 17.43Q21.25 18.5 21.25 16.7L21.25 7.3Q21.25 5.5 19.81 6.57z'/><path d='M10.81 6.57L4.94 10.93Q3.5 12 4.94 13.07L10.81 17.43Q12.25 18.5 12.25 16.7L12.25 7.3Q12.25 5.5 10.81 6.57z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M19.81 6.57L13.94 10.93Q12.5 12 13.94 13.07L19.81 17.43Q21.25 18.5 21.25 16.7L21.25 7.3Q21.25 5.5 19.81 6.57z'/><path d='M10.81 6.57L4.94 10.93Q3.5 12 4.94 13.07L10.81 17.43Q12.25 18.5 12.25 16.7L12.25 7.3Q12.25 5.5 10.81 6.57z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
