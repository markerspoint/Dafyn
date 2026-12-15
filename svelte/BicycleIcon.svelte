<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6.9' cy='14.55' r='3.4'/><circle cx='17.1' cy='14.55' r='3.4'/><path d='M6.9 14.55 9.87 9.02h5.31L17.1 14.55M9.87 9.02l2.13 5.53H6.9M15.19 9.02 12 14.55M8.6 6.9h2.55M9.87 6.9v2.13M14.55 6.05h1.28l1.91 3.4'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><circle cx='6.9' cy='14.55' r='3.4'/><circle cx='17.1' cy='14.55' r='3.4'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6.9' cy='14.55' r='1.7' fill='black'/><circle cx='17.1' cy='14.55' r='1.7' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6.9' cy='14.55' r='3.4'/><circle cx='17.1' cy='14.55' r='3.4'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.9 14.55 9.87 9.02h5.31L17.1 14.55M9.87 9.02l2.13 5.53H6.9M15.19 9.02 12 14.55M8.6 6.9h2.55M9.87 6.9v2.13M14.55 6.05h1.28l1.91 3.4'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='6.9' cy='14.55' r='3.4'/><circle cx='17.1' cy='14.55' r='3.4'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6.9' cy='14.55' r='3.4'/><circle cx='17.1' cy='14.55' r='3.4'/><path d='M6.9 14.55 9.87 9.02h5.31L17.1 14.55M9.87 9.02l2.13 5.53H6.9M15.19 9.02 12 14.55M8.6 6.9h2.55M9.87 6.9v2.13M14.55 6.05h1.28l1.91 3.4'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
