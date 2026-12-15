<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.59' y='6.7' width='12.81' height='13.8' rx='3.45'/><path d='M9.29 6.7V3.5M14.71 6.7V3.5M8.06 3.5h2.46M13.48 3.5H15.94'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M12.84 9.84 9.49 14.44 12 14.44 11.16 17.37 14.51 12.76 12 12.76z'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='5.59' y='6.7' width='12.81' height='13.8' rx='3.45'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.84 9.84 9.49 14.44 12 14.44 11.16 17.37 14.51 12.76 12 12.76z' fill='black' stroke-width='1.25'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.59' y='6.7' width='12.81' height='13.8' rx='3.45'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.29 6.7V3.5M14.71 6.7V3.5M8.06 3.5h2.46M13.48 3.5H15.94'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='5.59' y='6.7' width='12.81' height='13.8' rx='3.45'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.59' y='6.7' width='12.81' height='13.8' rx='3.45'/><path d='M9.29 6.7V3.5M14.71 6.7V3.5M8.06 3.5h2.46M13.48 3.5H15.94'/><path d='M12.84 9.84 9.49 14.44 12 14.44 11.16 17.37 14.51 12.76 12 12.76z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
