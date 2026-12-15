<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.41 8.45h11.18a2.15 2.15 0 0 1 2.15 2.36l-0.6 6.23a2.58 2.58 0 0 1 -2.58 2.36H7.44a2.58 2.58 0 0 1 -2.58 -2.36L4.26 10.82A2.15 2.15 0 0 1 6.41 8.45z'/><path d='M9.42 8.45V6.73a2.15 2.15 0 0 1 2.15 -2.15h0.86A2.15 2.15 0 0 1 14.58 6.73v1.72'/><path d='M12 11.46v4.3M9.85 13.61h4.3'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 11.46v4.3M9.85 13.61h4.3' stroke-width='2.2'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.41 8.45h11.18a2.15 2.15 0 0 1 2.15 2.36l-0.6 6.23a2.58 2.58 0 0 1 -2.58 2.36H7.44a2.58 2.58 0 0 1 -2.58 -2.36L4.26 10.82A2.15 2.15 0 0 1 6.41 8.45z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.42 8.45V6.73a2.15 2.15 0 0 1 2.15 -2.15h0.86A2.15 2.15 0 0 1 14.58 6.73v1.72'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M6.41 8.45h11.18a2.15 2.15 0 0 1 2.15 2.36l-0.6 6.23a2.58 2.58 0 0 1 -2.58 2.36H7.44a2.58 2.58 0 0 1 -2.58 -2.36L4.26 10.82A2.15 2.15 0 0 1 6.41 8.45z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.41 8.45h11.18a2.15 2.15 0 0 1 2.15 2.36l-0.6 6.23a2.58 2.58 0 0 1 -2.58 2.36H7.44a2.58 2.58 0 0 1 -2.58 -2.36L4.26 10.82A2.15 2.15 0 0 1 6.41 8.45z'/><path d='M9.42 8.45V6.73a2.15 2.15 0 0 1 2.15 -2.15h0.86A2.15 2.15 0 0 1 14.58 6.73v1.72'/><path d='M12 11.46v4.3M9.85 13.61h4.3'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
