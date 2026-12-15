<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='5.74' width='17' height='3.58' rx='1.79'/><path d='M12.89 9.32v6.93a2.01 2.01 0 0 0 2.01 2.01h3.58a2.01 2.01 0 0 0 2.01 -2.01V9.32'/><path d='M6.18 9.32v8.95M15.58 13.79h2.24'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='3.5' y='5.74' width='17' height='3.58' rx='1.79'/><rect x='12.89' y='9.32' width='7.61' height='8.95' rx='2.01'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M15.58 13.79h2.24'/><path d='M12.89 9.32h7.61' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='5.74' width='17' height='3.58' rx='1.79'/><rect x='12.89' y='9.32' width='7.61' height='8.95' rx='2.01'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.18 9.32v8.95'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.5' y='5.74' width='17' height='3.58' rx='1.79'/><rect x='12.89' y='9.32' width='7.61' height='8.95' rx='2.01'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='5.74' width='17' height='3.58' rx='1.79'/><path d='M12.89 9.32v6.93a2.01 2.01 0 0 0 2.01 2.01h3.58a2.01 2.01 0 0 0 2.01 -2.01V9.32'/><path d='M6.18 9.32v8.95M15.58 13.79h2.24'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
