<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='5.93' r='2.43'/><path d='M10.3 8.12h3.4l0.58 4.37H16.86a2.43 2.43 0 0 1 2.43 2.43v1.94h-14.57v-1.94A2.43 2.43 0 0 1 7.14 12.49h2.57z'/><path d='M4.71 20.5h14.57'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><circle cx='12' cy='5.93' r='2.43'/><path d='M10.3 8.12h3.4l0.58 4.37H16.86a2.43 2.43 0 0 1 2.43 2.43v1.94h-14.57v-1.94A2.43 2.43 0 0 1 7.14 12.49h2.57z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.57 8.36h4.86' stroke-width='1.5'/><path d='M5.2 16.86h13.6' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='5.93' r='2.43'/><path d='M10.3 8.12h3.4l0.58 4.37H16.86a2.43 2.43 0 0 1 2.43 2.43v1.94h-14.57v-1.94A2.43 2.43 0 0 1 7.14 12.49h2.57z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.71 20.5h14.57'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='12' cy='5.93' r='2.43'/><path d='M10.3 8.12h3.4l0.58 4.37H16.86a2.43 2.43 0 0 1 2.43 2.43v1.94h-14.57v-1.94A2.43 2.43 0 0 1 7.14 12.49h2.57z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='5.93' r='2.43'/><path d='M10.3 8.12h3.4l0.58 4.37H16.86a2.43 2.43 0 0 1 2.43 2.43v1.94h-14.57v-1.94A2.43 2.43 0 0 1 7.14 12.49h2.57z'/><path d='M4.71 20.5h14.57'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
