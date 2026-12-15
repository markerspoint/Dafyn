<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.61 6.85h4.79v0.96c0 0.86 0.57 1.44 1.34 1.92a3.35 3.35 0 0 1 1.53 2.87V18.11a2.39 2.39 0 0 1 -2.39 2.39H9.13A2.39 2.39 0 0 1 6.73 18.11v-5.51a3.35 3.35 0 0 1 1.53 -2.87c0.77 -0.48 1.34 -1.05 1.34 -1.92z'/><rect x='9.13' y='3.5' width='5.75' height='2.39' rx='0.96'/><path d='M8.65 14.75c1.15 0.77 2.2 0.77 3.35 0s2.2 -0.77 3.35 0'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.69 6.37h8.62' stroke-width='1.4'/><path d='M8.65 14.75c1.15 0.77 2.2 0.77 3.35 0s2.2 -0.77 3.35 0' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.61 6.85h4.79v0.96c0 0.86 0.57 1.44 1.34 1.92a3.35 3.35 0 0 1 1.53 2.87V18.11a2.39 2.39 0 0 1 -2.39 2.39H9.13A2.39 2.39 0 0 1 6.73 18.11v-5.51a3.35 3.35 0 0 1 1.53 -2.87c0.77 -0.48 1.34 -1.05 1.34 -1.92z'/><rect x='9.13' y='3.5' width='5.75' height='2.39' rx='0.96'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M9.61 6.85h4.79v0.96c0 0.86 0.57 1.44 1.34 1.92a3.35 3.35 0 0 1 1.53 2.87V18.11a2.39 2.39 0 0 1 -2.39 2.39H9.13A2.39 2.39 0 0 1 6.73 18.11v-5.51a3.35 3.35 0 0 1 1.53 -2.87c0.77 -0.48 1.34 -1.05 1.34 -1.92z'/><rect x='9.13' y='3.5' width='5.75' height='2.39' rx='0.96'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.61 6.85h4.79v0.96c0 0.86 0.57 1.44 1.34 1.92a3.35 3.35 0 0 1 1.53 2.87V18.11a2.39 2.39 0 0 1 -2.39 2.39H9.13A2.39 2.39 0 0 1 6.73 18.11v-5.51a3.35 3.35 0 0 1 1.53 -2.87c0.77 -0.48 1.34 -1.05 1.34 -1.92z'/><rect x='9.13' y='3.5' width='5.75' height='2.39' rx='0.96'/><path d='M8.65 14.75c1.15 0.77 2.2 0.77 3.35 0s2.2 -0.77 3.35 0'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
