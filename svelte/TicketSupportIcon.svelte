<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 8.22a2.83 2.83 0 0 1 2.83 -2.83h11.33a2.83 2.83 0 0 1 2.83 2.83v1.18a2.6 2.6 0 0 0 0 5.19V15.78a2.83 2.83 0 0 1 -2.83 2.83H6.33a2.83 2.83 0 0 1 -2.83 -2.83v-1.18a2.6 2.6 0 0 0 0 -5.19z'/><path d='M10.35 10.35a1.65 1.65 0 1 1 2.36 1.51c-0.47 0.24 -0.71 0.57 -0.71 1.09v0.24'/><circle cx='12' cy='15.54' r='0.38' fill='currentColor'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.35 10.35a1.65 1.65 0 1 1 2.36 1.51c-0.47 0.24 -0.71 0.57 -0.71 1.09v0.24' stroke-width='1.8'/><circle cx='12' cy='15.54' r='1.04' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 8.22a2.83 2.83 0 0 1 2.83 -2.83h11.33a2.83 2.83 0 0 1 2.83 2.83v1.18a2.6 2.6 0 0 0 0 5.19V15.78a2.83 2.83 0 0 1 -2.83 2.83H6.33a2.83 2.83 0 0 1 -2.83 -2.83v-1.18a2.6 2.6 0 0 0 0 -5.19z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 8.22a2.83 2.83 0 0 1 2.83 -2.83h11.33a2.83 2.83 0 0 1 2.83 2.83v1.18a2.6 2.6 0 0 0 0 5.19V15.78a2.83 2.83 0 0 1 -2.83 2.83H6.33a2.83 2.83 0 0 1 -2.83 -2.83v-1.18a2.6 2.6 0 0 0 0 -5.19z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 8.22a2.83 2.83 0 0 1 2.83 -2.83h11.33a2.83 2.83 0 0 1 2.83 2.83v1.18a2.6 2.6 0 0 0 0 5.19V15.78a2.83 2.83 0 0 1 -2.83 2.83H6.33a2.83 2.83 0 0 1 -2.83 -2.83v-1.18a2.6 2.6 0 0 0 0 -5.19z'/><path d='M10.35 10.35a1.65 1.65 0 1 1 2.36 1.51c-0.47 0.24 -0.71 0.57 -0.71 1.09v0.24'/><circle cx='12' cy='15.54' r='0.38' fill='currentColor'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
