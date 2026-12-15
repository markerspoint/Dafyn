<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='6.03' width='17' height='11.95' rx='3.68'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M10.16 10.25a1.75 1.75 0 0 0 -1.47 -0.78H8.32a1.84 1.84 0 0 0 -1.84 1.84v1.38a1.84 1.84 0 0 0 1.84 1.84h0.28a1.56 1.56 0 0 0 1.56 -1.56v-0.51H8.78M12.69 9.47v5.05M15.45 14.53v-5.05h2.53M15.45 12h2.07'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='3.5' y='6.03' width='17' height='11.95' rx='3.68'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.16 10.25a1.75 1.75 0 0 0 -1.47 -0.78H8.32a1.84 1.84 0 0 0 -1.84 1.84v1.38a1.84 1.84 0 0 0 1.84 1.84h0.28a1.56 1.56 0 0 0 1.56 -1.56v-0.51H8.78M12.69 9.47v5.05M15.45 14.53v-5.05h2.53M15.45 12h2.07' stroke-width='1.7'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='6.03' width='17' height='11.95' rx='3.68'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.5' y='6.03' width='17' height='11.95' rx='3.68'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='6.03' width='17' height='11.95' rx='3.68'/><path d='M10.16 10.25a1.75 1.75 0 0 0 -1.47 -0.78H8.32a1.84 1.84 0 0 0 -1.84 1.84v1.38a1.84 1.84 0 0 0 1.84 1.84h0.28a1.56 1.56 0 0 0 1.56 -1.56v-0.51H8.78M12.69 9.47v5.05M15.45 14.53v-5.05h2.53M15.45 12h2.07'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
