<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.21 13.9H16.31A3.41 3.41 0 1 0 15.58 7.16A4.32 4.32 0 0 0 6.99 8A2.96 2.96 0 0 0 7.21 13.9z'/><path d='M12.67 12.99l-2.73 3.87h3.64l-2.27 3.64'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M7.21 13.9H16.31A3.41 3.41 0 1 0 15.58 7.16A4.32 4.32 0 0 0 6.99 8A2.96 2.96 0 0 0 7.21 13.9z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.67 12.99l-2.73 3.87' stroke-width='4'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.21 13.9H16.31A3.41 3.41 0 1 0 15.58 7.16A4.32 4.32 0 0 0 6.99 8A2.96 2.96 0 0 0 7.21 13.9z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.67 12.99l-2.73 3.87h3.64l-2.27 3.64'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M7.21 13.9H16.31A3.41 3.41 0 1 0 15.58 7.16A4.32 4.32 0 0 0 6.99 8A2.96 2.96 0 0 0 7.21 13.9z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.21 13.9H16.31A3.41 3.41 0 1 0 15.58 7.16A4.32 4.32 0 0 0 6.99 8A2.96 2.96 0 0 0 7.21 13.9z'/><path d='M12.67 12.99l-2.73 3.87h3.64l-2.27 3.64'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
