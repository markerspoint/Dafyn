<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.25' y='5.25' width='13.5' height='13.5' rx='3' transform='rotate(45 12 12)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M12 7.75c1.85 1.85 3.15 3.55 3.15 5.45a3.15 3.15 0 0 1-6.3 0c0-1.1.5-1.95 1.05-2.45.3.8.8 1.3 1.3 1.3 0-1.6.3-3 .8-4.3z'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='5.25' y='5.25' width='13.5' height='13.5' rx='3' transform='rotate(45 12 12)'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 7.75c1.85 1.85 3.15 3.55 3.15 5.45a3.15 3.15 0 0 1-6.3 0c0-1.1.5-1.95 1.05-2.45.3.8.8 1.3 1.3 1.3 0-1.6.3-3 .8-4.3z' fill='black' stroke-width='1.4'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.25' y='5.25' width='13.5' height='13.5' rx='3' transform='rotate(45 12 12)'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='5.25' y='5.25' width='13.5' height='13.5' rx='3' transform='rotate(45 12 12)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.25' y='5.25' width='13.5' height='13.5' rx='3' transform='rotate(45 12 12)'/><path d='M12 7.75c1.85 1.85 3.15 3.55 3.15 5.45a3.15 3.15 0 0 1-6.3 0c0-1.1.5-1.95 1.05-2.45.3.8.8 1.3 1.3 1.3 0-1.6.3-3 .8-4.3z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
