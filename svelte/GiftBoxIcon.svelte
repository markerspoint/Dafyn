<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='6.93' width='17' height='4.5' rx='1.75'/><path d='M5 11.43v6a2.5 2.5 0 0 0 2.5 2.5h9A2.5 2.5 0 0 0 19 17.43v-6'/><path d='M12 6.93c-1.25 -2.5 -4.75 -4 -5 -1.75C6.85 6.43 8.5 6.93 12 6.93z'/><path d='M12 6.93c1.25 -2.5 4.75 -4 5 -1.75 0.15 1.25 -1.5 1.75 -5 1.75z'/><path d='M12 6.93v13'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 8.43v10.25' stroke-width='1.6'/><path d='M5 11.43h14' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='6.93' width='17' height='4.5' rx='1.75'/><path d='M5 11.43v6a2.5 2.5 0 0 0 2.5 2.5h9A2.5 2.5 0 0 0 19 17.43v-6z'/><path d='M12 6.93c-1.25 -2.5 -4.75 -4 -5 -1.75C6.85 6.43 8.5 6.93 12 6.93z'/><path d='M12 6.93c1.25 -2.5 4.75 -4 5 -1.75 0.15 1.25 -1.5 1.75 -5 1.75z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.5' y='6.93' width='17' height='4.5' rx='1.75'/><path d='M5 11.43v6a2.5 2.5 0 0 0 2.5 2.5h9A2.5 2.5 0 0 0 19 17.43v-6z'/><path d='M12 6.93c-1.25 -2.5 -4.75 -4 -5 -1.75C6.85 6.43 8.5 6.93 12 6.93z'/><path d='M12 6.93c1.25 -2.5 4.75 -4 5 -1.75 0.15 1.25 -1.5 1.75 -5 1.75z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='6.93' width='17' height='4.5' rx='1.75'/><path d='M5 11.43v6a2.5 2.5 0 0 0 2.5 2.5h9A2.5 2.5 0 0 0 19 17.43v-6'/><path d='M12 6.93c-1.25 -2.5 -4.75 -4 -5 -1.75C6.85 6.43 8.5 6.93 12 6.93z'/><path d='M12 6.93c1.25 -2.5 4.75 -4 5 -1.75 0.15 1.25 -1.5 1.75 -5 1.75z'/><path d='M12 6.93v13'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
