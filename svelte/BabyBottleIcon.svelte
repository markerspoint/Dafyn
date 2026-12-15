<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.39 6.26c0 -1.61 0.55 -2.76 1.61 -2.76s1.61 1.15 1.61 2.76z'/><rect x='8.55' y='6.26' width='6.89' height='2.53' rx='1.15'/><rect x='7.41' y='8.78' width='9.19' height='11.72' rx='2.76'/><path d='M7.41 12.69h2.76M7.41 15.91h2.76'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M10.39 6.26c0 -1.61 0.55 -2.76 1.61 -2.76s1.61 1.15 1.61 2.76z'/><rect x='8.55' y='6.26' width='6.89' height='2.53' rx='1.15'/><rect x='7.41' y='8.78' width='9.19' height='11.72' rx='2.76'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.86 6.39h8.27M7.86 8.88h8.27' stroke-width='1.3'/><path d='M6.49 12.69h3.68M6.49 15.91h3.68' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.39 6.26c0 -1.61 0.55 -2.76 1.61 -2.76s1.61 1.15 1.61 2.76z'/><rect x='8.55' y='6.26' width='6.89' height='2.53' rx='1.15'/><rect x='7.41' y='8.78' width='9.19' height='11.72' rx='2.76'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M10.39 6.26c0 -1.61 0.55 -2.76 1.61 -2.76s1.61 1.15 1.61 2.76z'/><rect x='8.55' y='6.26' width='6.89' height='2.53' rx='1.15'/><rect x='7.41' y='8.78' width='9.19' height='11.72' rx='2.76'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.39 6.26c0 -1.61 0.55 -2.76 1.61 -2.76s1.61 1.15 1.61 2.76z'/><rect x='8.55' y='6.26' width='6.89' height='2.53' rx='1.15'/><rect x='7.41' y='8.78' width='9.19' height='11.72' rx='2.76'/><path d='M7.41 12.69h2.76M7.41 15.91h2.76'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
