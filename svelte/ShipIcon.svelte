<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 13.38h17l-1.88 4.64a1.84 1.84 0 0 1 -1.7 1.33H7.08a1.84 1.84 0 0 1 -1.7 -1.33z'/><path d='M6.95 13.38v-3.22A1.38 1.38 0 0 1 8.32 8.78h6.43a1.38 1.38 0 0 1 1.38 1.38v3.22'/><path d='M12.46 8.78V5.57a0.92 0.92 0 0 1 0.92 -0.92h0.69a0.92 0.92 0 0 1 0.92 0.92v3.22'/><path d='M9.24 11.08h1.84'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.24 11.08h1.84'/><path d='M4.65 13.38h14.7' stroke-width='1.5'/><path d='M11.54 8.78h3.68' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 13.38h17l-1.88 4.64a1.84 1.84 0 0 1 -1.7 1.33H7.08a1.84 1.84 0 0 1 -1.7 -1.33z'/><rect x='6.95' y='8.78' width='9.19' height='4.59' rx='1.38'/><rect x='12' y='4.65' width='2.76' height='4.14' rx='0.92'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 13.38h17l-1.88 4.64a1.84 1.84 0 0 1 -1.7 1.33H7.08a1.84 1.84 0 0 1 -1.7 -1.33z'/><rect x='6.95' y='8.78' width='9.19' height='4.59' rx='1.38'/><rect x='12' y='4.65' width='2.76' height='4.14' rx='0.92'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 13.38h17l-1.88 4.64a1.84 1.84 0 0 1 -1.7 1.33H7.08a1.84 1.84 0 0 1 -1.7 -1.33z'/><path d='M6.95 13.38v-3.22A1.38 1.38 0 0 1 8.32 8.78h6.43a1.38 1.38 0 0 1 1.38 1.38v3.22'/><path d='M12.46 8.78V5.57a0.92 0.92 0 0 1 0.92 -0.92h0.69a0.92 0.92 0 0 1 0.92 0.92v3.22'/><path d='M9.24 11.08h1.84'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
