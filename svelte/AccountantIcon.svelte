<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='9.7' cy='7.4' r='3.68'/><path d='M3.5 19.35v-0.23A5.51 5.51 0 0 1 9.01 13.61H11.31'/><rect x='14.07' y='12' width='6.43' height='8.27' rx='1.84'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M16.14 14.53h2.3M16.37 17.51h0M18.2 17.51h0'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><circle cx='9.7' cy='7.4' r='3.68'/><path d='M3.5 19.12A5.51 5.51 0 0 1 9.01 13.61H12.69v5.74H3.5z'/><rect x='14.07' y='12' width='6.43' height='8.27' rx='1.84'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 12.46v8.27' stroke-width='1.6'/><path d='M16.14 14.53h2.3' stroke-width='1.6'/><path d='M16.37 17.51h0M18.2 17.51h0' stroke-width='1.8'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='9.7' cy='7.4' r='3.68'/><path d='M3.5 19.12A5.51 5.51 0 0 1 9.01 13.61H12.69v5.74H3.5z'/><rect x='14.07' y='12' width='6.43' height='8.27' rx='1.84'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='9.7' cy='7.4' r='3.68'/><path d='M3.5 19.12A5.51 5.51 0 0 1 9.01 13.61H12.69v5.74H3.5z'/><rect x='14.07' y='12' width='6.43' height='8.27' rx='1.84'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='9.7' cy='7.4' r='3.68'/><path d='M3.5 19.35v-0.23A5.51 5.51 0 0 1 9.01 13.61H11.31'/><rect x='14.07' y='12' width='6.43' height='8.27' rx='1.84'/><path d='M16.14 14.53h2.3M16.37 17.51h0M18.2 17.51h0'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
