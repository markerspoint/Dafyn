<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 13.12h17l-1.74 4.65A1.79 1.79 0 0 1 17.07 18.94H6.93a1.79 1.79 0 0 1 -1.68 -1.16z'/><path d='M6.18 13.12v-2.68a1.34 1.34 0 0 1 1.34 -1.34h8.05a1.34 1.34 0 0 1 1.34 1.34v2.68'/><path d='M12.45 9.1V5.96a0.89 0.89 0 0 1 0.89 -0.89h1.34a0.89 0.89 0 0 1 0.89 0.89V9.1'/><path d='M7.97 16.03h0.89M11.55 16.03h0.89M15.13 16.03h0.89'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.97 16.03h0.89M11.55 16.03h0.89M15.13 16.03h0.89'/><path d='M5.74 13.12h12.53' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 13.12h17l-1.74 4.65A1.79 1.79 0 0 1 17.07 18.94H6.93a1.79 1.79 0 0 1 -1.68 -1.16z'/><rect x='6.18' y='9.1' width='10.74' height='4.03' rx='1.34'/><rect x='12.45' y='5.07' width='3.13' height='4.03' rx='0.89'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 13.12h17l-1.74 4.65A1.79 1.79 0 0 1 17.07 18.94H6.93a1.79 1.79 0 0 1 -1.68 -1.16z'/><rect x='6.18' y='9.1' width='10.74' height='4.03' rx='1.34'/><rect x='12.45' y='5.07' width='3.13' height='4.03' rx='0.89'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 13.12h17l-1.74 4.65A1.79 1.79 0 0 1 17.07 18.94H6.93a1.79 1.79 0 0 1 -1.68 -1.16z'/><path d='M6.18 13.12v-2.68a1.34 1.34 0 0 1 1.34 -1.34h8.05a1.34 1.34 0 0 1 1.34 1.34v2.68'/><path d='M12.45 9.1V5.96a0.89 0.89 0 0 1 0.89 -0.89h1.34a0.89 0.89 0 0 1 0.89 0.89V9.1'/><path d='M7.97 16.03h0.89M11.55 16.03h0.89M15.13 16.03h0.89'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
