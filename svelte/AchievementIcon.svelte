<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.5 2.75h3l1.5 3 1.5-3h3l-2.75 5.5h-3.5z'/><circle cx='12' cy='14.5' r='6.5'/><path d='M12 11.1L12.94 13.31L15.33 13.52L13.52 15.09L14.06 17.43L12 16.2L9.94 17.43L10.48 15.09L8.67 13.52L11.06 13.31z' fill='currentColor' stroke-width='.8'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 11.1L12.94 13.31L15.33 13.52L13.52 15.09L14.06 17.43L12 16.2L9.94 17.43L10.48 15.09L8.67 13.52L11.06 13.31z' fill='black' stroke-width='1'/><path d='M8.5 8h7' stroke-width='1.4'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.5 2.75h3l1.5 3 1.5-3h3l-2.75 5.5h-3.5z'/><circle cx='12' cy='14.5' r='6.5'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M7.5 2.75h3l1.5 3 1.5-3h3l-2.75 5.5h-3.5z'/><circle cx='12' cy='14.5' r='6.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.5 2.75h3l1.5 3 1.5-3h3l-2.75 5.5h-3.5z'/><circle cx='12' cy='14.5' r='6.5'/><path d='M12 11.1L12.94 13.31L15.33 13.52L13.52 15.09L14.06 17.43L12 16.2L9.94 17.43L10.48 15.09L8.67 13.52L11.06 13.31z' fill='currentColor' stroke-width='.8'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
