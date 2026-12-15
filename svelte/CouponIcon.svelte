<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.86 5.86h12.28A2.36 2.36 0 0 1 20.5 8.22v1.89a1.89 1.89 0 0 0 0 3.78v1.89a2.36 2.36 0 0 1 -2.36 2.36h-12.28A2.36 2.36 0 0 1 3.5 15.78v-1.89a1.89 1.89 0 0 0 0 -3.78V8.22a2.36 2.36 0 0 1 2.36 -2.36z'/><path d='M9.17 14.83l5.67 -5.67'/><circle cx='9.4' cy='9.4' r='0.47'/><circle cx='14.6' cy='14.6' r='0.47'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.17 14.83l5.67 -5.67' stroke-width='1.9'/><circle cx='9.4' cy='9.4' r='1.42' fill='black' stroke='none'/><circle cx='14.6' cy='14.6' r='1.42' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.86 5.86h12.28A2.36 2.36 0 0 1 20.5 8.22v1.89a1.89 1.89 0 0 0 0 3.78v1.89a2.36 2.36 0 0 1 -2.36 2.36h-12.28A2.36 2.36 0 0 1 3.5 15.78v-1.89a1.89 1.89 0 0 0 0 -3.78V8.22a2.36 2.36 0 0 1 2.36 -2.36z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M5.86 5.86h12.28A2.36 2.36 0 0 1 20.5 8.22v1.89a1.89 1.89 0 0 0 0 3.78v1.89a2.36 2.36 0 0 1 -2.36 2.36h-12.28A2.36 2.36 0 0 1 3.5 15.78v-1.89a1.89 1.89 0 0 0 0 -3.78V8.22a2.36 2.36 0 0 1 2.36 -2.36z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.86 5.86h12.28A2.36 2.36 0 0 1 20.5 8.22v1.89a1.89 1.89 0 0 0 0 3.78v1.89a2.36 2.36 0 0 1 -2.36 2.36h-12.28A2.36 2.36 0 0 1 3.5 15.78v-1.89a1.89 1.89 0 0 0 0 -3.78V8.22a2.36 2.36 0 0 1 2.36 -2.36z'/><path d='M9.17 14.83l5.67 -5.67'/><circle cx='9.4' cy='9.4' r='0.47'/><circle cx='14.6' cy='14.6' r='0.47'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
