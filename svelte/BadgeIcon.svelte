<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.7 5.57H9.01a3.68 3.68 0 0 0 -3.68 3.68v7.58a3.68 3.68 0 0 0 3.68 3.68h5.97a3.68 3.68 0 0 0 3.68 -3.68V9.24a3.68 3.68 0 0 0 -3.68 -3.68h-0.69'/><rect x='9.7' y='3.5' width='4.59' height='3.68' rx='1.84'/><circle cx='12' cy='12.23' r='1.47'/><path d='M9.47 17.97a2.53 2.53 0 0 1 5.05 0'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='9.7' y='3.5' width='4.59' height='3.68' rx='1.84' stroke-width='3.5' fill='black'/><circle cx='12' cy='12.23' r='1.47' fill='black' stroke-width='1.5'/><path d='M9.47 17.97a2.53 2.53 0 0 1 5.05 0'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.34' y='5.57' width='13.32' height='14.93' rx='3.68'/></g></g><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='9.7' y='3.5' width='4.59' height='3.68' rx='1.84'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='5.34' y='5.57' width='13.32' height='14.93' rx='3.68'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.7 5.57H9.01a3.68 3.68 0 0 0 -3.68 3.68v7.58a3.68 3.68 0 0 0 3.68 3.68h5.97a3.68 3.68 0 0 0 3.68 -3.68V9.24a3.68 3.68 0 0 0 -3.68 -3.68h-0.69'/><rect x='9.7' y='3.5' width='4.59' height='3.68' rx='1.84'/><circle cx='12' cy='12.23' r='1.47'/><path d='M9.47 17.97a2.53 2.53 0 0 1 5.05 0'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
