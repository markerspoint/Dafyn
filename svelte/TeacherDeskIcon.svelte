<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='9.43' width='17' height='2.68' rx='1.34'/><rect x='13.34' y='12.11' width='5.37' height='6.93' rx='1.57'/><rect x='5.07' y='4.95' width='6.71' height='2.68' rx='1.12'/><path d='M5.96 12.11v6.93'/><path d='M15.13 15.24h1.79'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M15.13 15.24h1.79'/><path d='M13.79 12.11h4.47' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='9.43' width='17' height='2.68' rx='1.34'/><rect x='13.34' y='12.11' width='5.37' height='6.93' rx='1.57'/><rect x='5.07' y='4.95' width='6.71' height='2.68' rx='1.12'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.96 12.11v6.93'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.5' y='9.43' width='17' height='2.68' rx='1.34'/><rect x='13.34' y='12.11' width='5.37' height='6.93' rx='1.57'/><rect x='5.07' y='4.95' width='6.71' height='2.68' rx='1.12'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='9.43' width='17' height='2.68' rx='1.34'/><rect x='13.34' y='12.11' width='5.37' height='6.93' rx='1.57'/><rect x='5.07' y='4.95' width='6.71' height='2.68' rx='1.12'/><path d='M5.96 12.11v6.93'/><path d='M15.13 15.24h1.79'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
