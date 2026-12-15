<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.87 10.36Q5 8.97 6.4 8.97L17.6 8.97Q19 8.97 19.13 10.36L19.73 17.38Q19.94 19.71 17.6 19.71L6.4 19.71Q4.06 19.71 4.27 17.38z'/><path d='M8.73 8.97V7.57a3.27 3.27 0 0 1 6.54 0V8.97'/><path d='M5.23 9.44 12 13.64l6.77 -4.2'/><circle cx='12' cy='13.64' r='0.84' fill='currentColor' stroke='none'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.23 9.44 12 13.64l6.77 -4.2' stroke-width='1.5'/><circle cx='12' cy='14.81' r='1.12' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.87 10.36Q5 8.97 6.4 8.97L17.6 8.97Q19 8.97 19.13 10.36L19.73 17.38Q19.94 19.71 17.6 19.71L6.4 19.71Q4.06 19.71 4.27 17.38z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.73 8.97V7.57a3.27 3.27 0 0 1 6.54 0V8.97'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M4.87 10.36Q5 8.97 6.4 8.97L17.6 8.97Q19 8.97 19.13 10.36L19.73 17.38Q19.94 19.71 17.6 19.71L6.4 19.71Q4.06 19.71 4.27 17.38z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.87 10.36Q5 8.97 6.4 8.97L17.6 8.97Q19 8.97 19.13 10.36L19.73 17.38Q19.94 19.71 17.6 19.71L6.4 19.71Q4.06 19.71 4.27 17.38z'/><path d='M8.73 8.97V7.57a3.27 3.27 0 0 1 6.54 0V8.97'/><path d='M5.23 9.44 12 13.64l6.77 -4.2'/><circle cx='12' cy='13.64' r='0.84' fill='currentColor' stroke='none'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
