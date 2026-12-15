<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3C14 3 15 4.5 14.5 6 16.5 5.5 17.5 7.5 16 9 18.5 9 19 11.5 17 12.75 18.5 14 17.5 16.5 15 16 14.5 17.5 13 18 12 18C11 18 9.5 17.5 9 16 6.5 16.5 5.5 14 7 12.75 5 11.5 5.5 9 8 9 6.5 7.5 7.5 5.5 9.5 6 9 4.5 10 3 12 3z'/><path d='M12 21.5V7.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 18V7.5' stroke-width='1.8'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3C14 3 15 4.5 14.5 6 16.5 5.5 17.5 7.5 16 9 18.5 9 19 11.5 17 12.75 18.5 14 17.5 16.5 15 16 14.5 17.5 13 18 12 18C11 18 9.5 17.5 9 16 6.5 16.5 5.5 14 7 12.75 5 11.5 5.5 9 8 9 6.5 7.5 7.5 5.5 9.5 6 9 4.5 10 3 12 3z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 18v3.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 3C14 3 15 4.5 14.5 6 16.5 5.5 17.5 7.5 16 9 18.5 9 19 11.5 17 12.75 18.5 14 17.5 16.5 15 16 14.5 17.5 13 18 12 18C11 18 9.5 17.5 9 16 6.5 16.5 5.5 14 7 12.75 5 11.5 5.5 9 8 9 6.5 7.5 7.5 5.5 9.5 6 9 4.5 10 3 12 3z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3C14 3 15 4.5 14.5 6 16.5 5.5 17.5 7.5 16 9 18.5 9 19 11.5 17 12.75 18.5 14 17.5 16.5 15 16 14.5 17.5 13 18 12 18C11 18 9.5 17.5 9 16 6.5 16.5 5.5 14 7 12.75 5 11.5 5.5 9 8 9 6.5 7.5 7.5 5.5 9.5 6 9 4.5 10 3 12 3z'/><path d='M12 21.5V7.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
