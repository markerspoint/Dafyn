<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='4.95' width='17' height='12.08' rx='3.13'/><path d='M5.74 17.03a2.01 2.01 0 0 0 4.03 0M14.24 17.03a2.01 2.01 0 0 0 4.03 0'/><rect x='6.18' y='7.86' width='4.47' height='3.13' rx='1.12'/><rect x='13.34' y='7.86' width='4.47' height='3.13' rx='1.12'/><path d='M6.18 13.9h0.89M16.92 13.9h0.89'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='6.18' y='7.86' width='4.47' height='3.13' rx='1.12' fill='black'/><rect x='13.34' y='7.86' width='4.47' height='3.13' rx='1.12' fill='black'/><path d='M6.18 13.9h0.89M16.92 13.9h0.89'/><path d='M4.84 17.03h14.32' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='4.95' width='17' height='12.08' rx='3.13'/><path d='M5.74 17.03a2.01 2.01 0 0 0 4.03 0z'/><path d='M14.24 17.03a2.01 2.01 0 0 0 4.03 0z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.5' y='4.95' width='17' height='12.08' rx='3.13'/><path d='M5.74 17.03a2.01 2.01 0 0 0 4.03 0z'/><path d='M14.24 17.03a2.01 2.01 0 0 0 4.03 0z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='4.95' width='17' height='12.08' rx='3.13'/><path d='M5.74 17.03a2.01 2.01 0 0 0 4.03 0M14.24 17.03a2.01 2.01 0 0 0 4.03 0'/><rect x='6.18' y='7.86' width='4.47' height='3.13' rx='1.12'/><rect x='13.34' y='7.86' width='4.47' height='3.13' rx='1.12'/><path d='M6.18 13.9h0.89M16.92 13.9h0.89'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
