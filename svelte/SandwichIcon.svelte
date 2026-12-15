<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='4.92' width='17' height='4.72' rx='2.36'/><rect x='3.5' y='14.83' width='17' height='4.25' rx='2.12'/><path d='M3.74 12.24c1.18 -0.94 2.36 -0.94 3.54 0s2.36 0.94 3.54 0 2.36 -0.94 3.54 0 2.36 0.94 3.54 0 1.65 -0.71 2.36 -0.47'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='3.5' y='4.92' width='17' height='4.72' rx='2.36'/><path d='M4.44 9.64h15.11v5.19H4.44z'/><rect x='3.5' y='14.83' width='17' height='4.25' rx='2.12'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.56 9.64h18.89M2.56 14.83h18.89' stroke-width='1.5'/><path d='M3.74 12.24c1.18 -0.94 2.36 -0.94 3.54 0s2.36 0.94 3.54 0 2.36 -0.94 3.54 0 2.36 0.94 3.54 0 1.65 -0.71 2.36 -0.47' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='4.92' width='17' height='4.72' rx='2.36'/><path d='M4.44 9.64h15.11v5.19H4.44z'/><rect x='3.5' y='14.83' width='17' height='4.25' rx='2.12'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.5' y='4.92' width='17' height='4.72' rx='2.36'/><path d='M4.44 9.64h15.11v5.19H4.44z'/><rect x='3.5' y='14.83' width='17' height='4.25' rx='2.12'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='4.92' width='17' height='4.72' rx='2.36'/><rect x='3.5' y='14.83' width='17' height='4.25' rx='2.12'/><path d='M3.74 12.24c1.18 -0.94 2.36 -0.94 3.54 0s2.36 0.94 3.54 0 2.36 -0.94 3.54 0 2.36 0.94 3.54 0 1.65 -0.71 2.36 -0.47'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
