<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.97 6.63h8.05v0.89c1.79 0.81 2.91 2.24 2.91 4.03v5.82a3.13 3.13 0 0 1 -3.13 3.13h-7.61a3.13 3.13 0 0 1 -3.13 -3.13v-5.82c0 -1.79 1.12 -3.22 2.91 -4.03z'/><rect x='7.08' y='3.5' width='9.84' height='3.13' rx='1.34'/><circle cx='12' cy='14.68' r='2.68'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.97 6.63h8.05' stroke-width='1.5'/><circle cx='12' cy='14.68' r='2.68'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.97 6.63h8.05v0.89c1.79 0.81 2.91 2.24 2.91 4.03v5.82a3.13 3.13 0 0 1 -3.13 3.13h-7.61a3.13 3.13 0 0 1 -3.13 -3.13v-5.82c0 -1.79 1.12 -3.22 2.91 -4.03z'/><rect x='7.08' y='3.5' width='9.84' height='3.13' rx='1.34'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M7.97 6.63h8.05v0.89c1.79 0.81 2.91 2.24 2.91 4.03v5.82a3.13 3.13 0 0 1 -3.13 3.13h-7.61a3.13 3.13 0 0 1 -3.13 -3.13v-5.82c0 -1.79 1.12 -3.22 2.91 -4.03z'/><rect x='7.08' y='3.5' width='9.84' height='3.13' rx='1.34'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.97 6.63h8.05v0.89c1.79 0.81 2.91 2.24 2.91 4.03v5.82a3.13 3.13 0 0 1 -3.13 3.13h-7.61a3.13 3.13 0 0 1 -3.13 -3.13v-5.82c0 -1.79 1.12 -3.22 2.91 -4.03z'/><rect x='7.08' y='3.5' width='9.84' height='3.13' rx='1.34'/><circle cx='12' cy='14.68' r='2.68'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
