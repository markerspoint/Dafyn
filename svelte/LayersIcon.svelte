<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.07 3.8L19.68 7.2Q20.75 7.75 19.68 8.3L13.07 11.7Q12 12.25 10.93 11.7L4.32 8.3Q3.25 7.75 4.32 7.2L10.93 3.8Q12 3.25 13.07 3.8z'/><path d='M3.25 12L10.93 15.95Q12 16.5 13.07 15.95L20.75 12'/><path d='M3.25 16.25L10.93 20.2Q12 20.75 13.07 20.2L20.75 16.25'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.07 3.8L19.68 7.2Q20.75 7.75 19.68 8.3L13.07 11.7Q12 12.25 10.93 11.7L4.32 8.3Q3.25 7.75 4.32 7.2L10.93 3.8Q12 3.25 13.07 3.8z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.25 12L10.93 15.95Q12 16.5 13.07 15.95L20.75 12'/><path d='M3.25 16.25L10.93 20.2Q12 20.75 13.07 20.2L20.75 16.25'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M13.07 3.8L19.68 7.2Q20.75 7.75 19.68 8.3L13.07 11.7Q12 12.25 10.93 11.7L4.32 8.3Q3.25 7.75 4.32 7.2L10.93 3.8Q12 3.25 13.07 3.8z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.07 3.8L19.68 7.2Q20.75 7.75 19.68 8.3L13.07 11.7Q12 12.25 10.93 11.7L4.32 8.3Q3.25 7.75 4.32 7.2L10.93 3.8Q12 3.25 13.07 3.8z'/><path d='M3.25 12L10.93 15.95Q12 16.5 13.07 15.95L20.75 12'/><path d='M3.25 16.25L10.93 20.2Q12 20.75 13.07 20.2L20.75 16.25'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
