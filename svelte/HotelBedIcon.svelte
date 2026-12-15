<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='4.42' width='3.22' height='15.16' rx='1.61'/><path d='M6.72 11.31h11.95a1.84 1.84 0 0 1 1.84 1.84v1.38a1.84 1.84 0 0 1 -1.84 1.84h-11.95'/><rect x='7.64' y='7.63' width='5.05' height='3.68' rx='1.84'/><path d='M18.66 16.36v3.22'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='3.5' y='4.42' width='3.22' height='15.16' rx='1.61'/><rect x='5.11' y='11.31' width='15.39' height='5.05' rx='1.84'/><rect x='7.64' y='7.63' width='5.05' height='3.68' rx='1.84'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.72 11.31v5.05' stroke-width='1.5'/><path d='M7.41 11.31h5.51' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='4.42' width='3.22' height='15.16' rx='1.61'/><rect x='5.11' y='11.31' width='15.39' height='5.05' rx='1.84'/><rect x='7.64' y='7.63' width='5.05' height='3.68' rx='1.84'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M18.66 16.36v3.22'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.5' y='4.42' width='3.22' height='15.16' rx='1.61'/><rect x='5.11' y='11.31' width='15.39' height='5.05' rx='1.84'/><rect x='7.64' y='7.63' width='5.05' height='3.68' rx='1.84'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='4.42' width='3.22' height='15.16' rx='1.61'/><path d='M6.72 11.31h11.95a1.84 1.84 0 0 1 1.84 1.84v1.38a1.84 1.84 0 0 1 -1.84 1.84h-11.95'/><rect x='7.64' y='7.63' width='5.05' height='3.68' rx='1.84'/><path d='M18.66 16.36v3.22'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
