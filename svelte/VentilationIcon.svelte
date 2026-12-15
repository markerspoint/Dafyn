<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.25' y='4.25' width='15.5' height='15.5' rx='5.01'/><path d='M12 12c-0.82 -1.91 -0.36 -3.83 1.6 -4.79 1.28 1.37 0.96 3.28 -1.6 4.79z'/><path d='M12 12c-0.82 -1.91 -0.36 -3.83 1.6 -4.79 1.28 1.37 0.96 3.28 -1.6 4.79z' transform='rotate(120 12 12)'/><path d='M12 12c-0.82 -1.91 -0.36 -3.83 1.6 -4.79 1.28 1.37 0.96 3.28 -1.6 4.79z' transform='rotate(240 12 12)'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 12c-0.82 -1.91 -0.36 -3.83 1.6 -4.79 1.28 1.37 0.96 3.28 -1.6 4.79z' fill='black' stroke-width='1.5'/><path d='M12 12c-0.82 -1.91 -0.36 -3.83 1.6 -4.79 1.28 1.37 0.96 3.28 -1.6 4.79z' transform='rotate(120 12 12)' fill='black' stroke-width='1.5'/><path d='M12 12c-0.82 -1.91 -0.36 -3.83 1.6 -4.79 1.28 1.37 0.96 3.28 -1.6 4.79z' transform='rotate(240 12 12)' fill='black' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.25' y='4.25' width='15.5' height='15.5' rx='5.01'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='4.25' y='4.25' width='15.5' height='15.5' rx='5.01'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.25' y='4.25' width='15.5' height='15.5' rx='5.01'/><path d='M12 12c-0.82 -1.91 -0.36 -3.83 1.6 -4.79 1.28 1.37 0.96 3.28 -1.6 4.79z'/><path d='M12 12c-0.82 -1.91 -0.36 -3.83 1.6 -4.79 1.28 1.37 0.96 3.28 -1.6 4.79z' transform='rotate(120 12 12)'/><path d='M12 12c-0.82 -1.91 -0.36 -3.83 1.6 -4.79 1.28 1.37 0.96 3.28 -1.6 4.79z' transform='rotate(240 12 12)'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
