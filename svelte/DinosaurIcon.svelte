<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 15.1C6.49 15.1 7.86 10.5 11.77 10.5c2.3 0 3.22 0.92 3.68 -1.15l0.92 -3.91C16.59 4.53 17.28 4.07 18.2 4.07h0.92a1.38 1.38 0 0 1 0 2.76h-0.69L17.97 11.65c0 1.84 -0.46 3.45 -1.61 4.36v3.91h-2.3v-2.76h-4.14v2.76h-2.3v-3.91c-1.38 -0.23 -2.76 -0.46 -4.14 -0.92z'/><circle cx='18.43' cy='5.45' r='0.37' fill='currentColor'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='18.43' cy='5.45' r='0.69' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 15.1C6.49 15.1 7.86 10.5 11.77 10.5c2.3 0 3.22 0.92 3.68 -1.15l0.92 -3.91C16.59 4.53 17.28 4.07 18.2 4.07h0.92a1.38 1.38 0 0 1 0 2.76h-0.69L17.97 11.65c0 1.84 -0.46 3.45 -1.61 4.36v3.91h-2.3v-2.76h-4.14v2.76h-2.3v-3.91c-1.38 -0.23 -2.76 -0.46 -4.14 -0.92z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 15.1C6.49 15.1 7.86 10.5 11.77 10.5c2.3 0 3.22 0.92 3.68 -1.15l0.92 -3.91C16.59 4.53 17.28 4.07 18.2 4.07h0.92a1.38 1.38 0 0 1 0 2.76h-0.69L17.97 11.65c0 1.84 -0.46 3.45 -1.61 4.36v3.91h-2.3v-2.76h-4.14v2.76h-2.3v-3.91c-1.38 -0.23 -2.76 -0.46 -4.14 -0.92z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 15.1C6.49 15.1 7.86 10.5 11.77 10.5c2.3 0 3.22 0.92 3.68 -1.15l0.92 -3.91C16.59 4.53 17.28 4.07 18.2 4.07h0.92a1.38 1.38 0 0 1 0 2.76h-0.69L17.97 11.65c0 1.84 -0.46 3.45 -1.61 4.36v3.91h-2.3v-2.76h-4.14v2.76h-2.3v-3.91c-1.38 -0.23 -2.76 -0.46 -4.14 -0.92z'/><circle cx='18.43' cy='5.45' r='0.37' fill='currentColor'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
