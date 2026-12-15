<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.08 6.18a2.68 2.68 0 0 1 2.68 -2.68h4.47a2.68 2.68 0 0 1 2.68 2.68v1.12L13.79 10.43h-3.58L7.08 7.3z'/><path d='M10.66 10.43v0.89M13.34 10.43v0.89'/><path d='M9.76 6.63h4.47'/><rect x='5.96' y='11.33' width='12.08' height='9.17' rx='2.46'/><path d='M12 14.01v1.34'/><path d='M9.32 17.82h5.37'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 14.01v1.34' stroke-width='2.2'/><path d='M9.32 17.82h5.37' stroke-width='1.6'/><path d='M6.63 11.33h10.74' stroke-width='1.5'/><path d='M9.76 6.63h4.47' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.08 6.18a2.68 2.68 0 0 1 2.68 -2.68h4.47a2.68 2.68 0 0 1 2.68 2.68v1.12L13.79 10.43h-3.58L7.08 7.3z'/><rect x='10.66' y='9.76' width='2.68' height='1.79' rx='0.45'/><rect x='5.96' y='11.33' width='12.08' height='9.17' rx='2.46'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M7.08 6.18a2.68 2.68 0 0 1 2.68 -2.68h4.47a2.68 2.68 0 0 1 2.68 2.68v1.12L13.79 10.43h-3.58L7.08 7.3z'/><rect x='10.66' y='9.76' width='2.68' height='1.79' rx='0.45'/><rect x='5.96' y='11.33' width='12.08' height='9.17' rx='2.46'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.08 6.18a2.68 2.68 0 0 1 2.68 -2.68h4.47a2.68 2.68 0 0 1 2.68 2.68v1.12L13.79 10.43h-3.58L7.08 7.3z'/><path d='M10.66 10.43v0.89M13.34 10.43v0.89'/><path d='M9.76 6.63h4.47'/><rect x='5.96' y='11.33' width='12.08' height='9.17' rx='2.46'/><path d='M12 14.01v1.34'/><path d='M9.32 17.82h5.37'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
