<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.5 10.78c0 -0.8 0.35 -1.55 0.95 -2.05l5.1 -4.2a2.3 2.3 0 0 1 2.9 0l5.1 4.2c0.6 0.5 0.95 1.25 0.95 2.05V17.48a2.5 2.5 0 0 1 -2.5 2.5h-11A2.5 2.5 0 0 1 4.5 17.48z'/><path d='M9.75 19.98v-3.25a2.25 2.25 0 0 1 4.5 0v3.25'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M4.5 10.78c0 -0.8 0.35 -1.55 0.95 -2.05l5.1 -4.2a2.3 2.3 0 0 1 2.9 0l5.1 4.2c0.6 0.5 0.95 1.25 0.95 2.05V17.48a2.5 2.5 0 0 1 -2.5 2.5h-11A2.5 2.5 0 0 1 4.5 17.48z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.75 19.98v-3.25a2.25 2.25 0 0 1 4.5 0v3.25z' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.5 10.78c0 -0.8 0.35 -1.55 0.95 -2.05l5.1 -4.2a2.3 2.3 0 0 1 2.9 0l5.1 4.2c0.6 0.5 0.95 1.25 0.95 2.05V17.48a2.5 2.5 0 0 1 -2.5 2.5h-11A2.5 2.5 0 0 1 4.5 17.48z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M4.5 10.78c0 -0.8 0.35 -1.55 0.95 -2.05l5.1 -4.2a2.3 2.3 0 0 1 2.9 0l5.1 4.2c0.6 0.5 0.95 1.25 0.95 2.05V17.48a2.5 2.5 0 0 1 -2.5 2.5h-11A2.5 2.5 0 0 1 4.5 17.48z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.5 10.78c0 -0.8 0.35 -1.55 0.95 -2.05l5.1 -4.2a2.3 2.3 0 0 1 2.9 0l5.1 4.2c0.6 0.5 0.95 1.25 0.95 2.05V17.48a2.5 2.5 0 0 1 -2.5 2.5h-11A2.5 2.5 0 0 1 4.5 17.48z'/><path d='M9.75 19.98v-3.25a2.25 2.25 0 0 1 4.5 0v3.25'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
