<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 16C7 16 4 13.25 3.5 8.75 7 9 10 11.5 12 16z'/><path d='M12 16C17 16 20 13.25 20.5 8.75 17 9 14 11.5 12 16z'/><path d='M12 4.5C14.5 6.75 15.25 10.75 12 16 8.75 10.75 9.5 6.75 12 4.5z'/><path d='M4 19.75h16'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 4.5C14.5 6.75 15.25 10.75 12 16 8.75 10.75 9.5 6.75 12 4.5z' stroke-width='4.5' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 16C7 16 4 13.25 3.5 8.75 7 9 10 11.5 12 16z'/><path d='M12 16C17 16 20 13.25 20.5 8.75 17 9 14 11.5 12 16z'/><path d='M12 4.5C14.5 6.75 15.25 10.75 12 16 8.75 10.75 9.5 6.75 12 4.5z'/></g></g><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 4.5C14.5 6.75 15.25 10.75 12 16 8.75 10.75 9.5 6.75 12 4.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4 19.75h16'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 16C7 16 4 13.25 3.5 8.75 7 9 10 11.5 12 16z'/><path d='M12 16C17 16 20 13.25 20.5 8.75 17 9 14 11.5 12 16z'/><path d='M12 4.5C14.5 6.75 15.25 10.75 12 16 8.75 10.75 9.5 6.75 12 4.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 16C7 16 4 13.25 3.5 8.75 7 9 10 11.5 12 16z'/><path d='M12 16C17 16 20 13.25 20.5 8.75 17 9 14 11.5 12 16z'/><path d='M12 4.5C14.5 6.75 15.25 10.75 12 16 8.75 10.75 9.5 6.75 12 4.5z'/><path d='M4 19.75h16'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
