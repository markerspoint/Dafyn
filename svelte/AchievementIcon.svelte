<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.81 3.5h2.79l1.4 2.79 1.4 -2.79h2.79l-2.56 5.12h-3.26z'/><circle cx='12' cy='14.45' r='6.05'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M12 11.28L12.88 13.34L15.1 13.54L13.42 15L13.92 17.18L12 16.03L10.08 17.18L10.58 15L8.9 13.54L11.12 13.34z' style='fill:var(--dafyn-secondary,currentColor)' stroke-width='.8'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M7.81 3.5h2.79l1.4 2.79 1.4 -2.79h2.79l-2.56 5.12h-3.26z'/><circle cx='12' cy='14.45' r='6.05'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 11.28L12.88 13.34L15.1 13.54L13.42 15L13.92 17.18L12 16.03L10.08 17.18L10.58 15L8.9 13.54L11.12 13.34z' fill='black' stroke-width='1'/><path d='M8.74 8.39h6.52' stroke-width='1.4'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.81 3.5h2.79l1.4 2.79 1.4 -2.79h2.79l-2.56 5.12h-3.26z'/><circle cx='12' cy='14.45' r='6.05'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M7.81 3.5h2.79l1.4 2.79 1.4 -2.79h2.79l-2.56 5.12h-3.26z'/><circle cx='12' cy='14.45' r='6.05'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.81 3.5h2.79l1.4 2.79 1.4 -2.79h2.79l-2.56 5.12h-3.26z'/><circle cx='12' cy='14.45' r='6.05'/><path d='M12 11.28L12.88 13.34L15.1 13.54L13.42 15L13.92 17.18L12 16.03L10.08 17.18L10.58 15L8.9 13.54L11.12 13.34z' fill='currentColor' stroke-width='.8'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
