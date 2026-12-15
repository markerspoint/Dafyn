<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse cx='8.5' cy='17.25' rx='3.25' ry='2.5' transform='rotate(-20 8.5 17.25)'/><path d='M11.5 4C12 6.75 16.5 7.25 16 11.75C15.5 9.75 13.5 9.25 11.5 9z'/><path d='M11.5 16.5V4'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse cx='8.5' cy='17.25' rx='3.25' ry='2.5' transform='rotate(-20 8.5 17.25)'/><path d='M11.5 4C12 6.75 16.5 7.25 16 11.75C15.5 9.75 13.5 9.25 11.5 9z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.5 16.5V4'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><ellipse cx='8.5' cy='17.25' rx='3.25' ry='2.5' transform='rotate(-20 8.5 17.25)'/><path d='M11.5 4C12 6.75 16.5 7.25 16 11.75C15.5 9.75 13.5 9.25 11.5 9z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse cx='8.5' cy='17.25' rx='3.25' ry='2.5' transform='rotate(-20 8.5 17.25)'/><path d='M11.5 4C12 6.75 16.5 7.25 16 11.75C15.5 9.75 13.5 9.25 11.5 9z'/><path d='M11.5 16.5V4'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
