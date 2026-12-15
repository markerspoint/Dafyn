<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='7.27' width='17' height='12.5' rx='3.5'/><path d='M12 7.27C10.5 4.27 7.75 3.27 7.75 5.27s2 2 4.25 2zM12 7.27c1.5 -3 4.25 -4 4.25 -2s-2 2 -4.25 2z'/><path d='M12 7.27v12.5M3.5 13.02h17'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='3.5' y='7.27' width='17' height='12.5' rx='3.5'/><path d='M12 7.27C10.5 4.27 7.75 3.27 7.75 5.27s2 2 4.25 2zM12 7.27c1.5 -3 4.25 -4 4.25 -2s-2 2 -4.25 2z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 8.52v10M5 13.02h14' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='7.27' width='17' height='12.5' rx='3.5'/><path d='M12 7.27C10.5 4.27 7.75 3.27 7.75 5.27s2 2 4.25 2zM12 7.27c1.5 -3 4.25 -4 4.25 -2s-2 2 -4.25 2z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.5' y='7.27' width='17' height='12.5' rx='3.5'/><path d='M12 7.27C10.5 4.27 7.75 3.27 7.75 5.27s2 2 4.25 2zM12 7.27c1.5 -3 4.25 -4 4.25 -2s-2 2 -4.25 2z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='7.27' width='17' height='12.5' rx='3.5'/><path d='M12 7.27C10.5 4.27 7.75 3.27 7.75 5.27s2 2 4.25 2zM12 7.27c1.5 -3 4.25 -4 4.25 -2s-2 2 -4.25 2z'/><path d='M12 7.27v12.5M3.5 13.02h17'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
