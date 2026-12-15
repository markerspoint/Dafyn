<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.05 5.09H8.83a3.63 3.63 0 0 0 -3.63 3.63v8.16a3.63 3.63 0 0 0 3.63 3.63h6.35a3.63 3.63 0 0 0 3.63 -3.63v-8.16a3.63 3.63 0 0 0 -3.63 -3.63h-0.23'/><rect x='9.05' y='3.5' width='5.89' height='3.4' rx='1.7'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M9.05 12.34l1.81 1.81 3.63 -3.63'/><path d='M9.05 16.88h5.89'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='5.2' y='5.09' width='13.6' height='15.41' rx='3.63'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='9.05' y='3.5' width='5.89' height='3.4' rx='1.7' stroke-width='4.5' fill='black'/><path d='M9.05 12.34l1.81 1.81 3.63 -3.63' stroke-width='2'/><path d='M9.05 16.88h5.89'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.2' y='5.09' width='13.6' height='15.41' rx='3.63'/></g></g><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='9.05' y='3.5' width='5.89' height='3.4' rx='1.7'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='5.2' y='5.09' width='13.6' height='15.41' rx='3.63'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.05 5.09H8.83a3.63 3.63 0 0 0 -3.63 3.63v8.16a3.63 3.63 0 0 0 3.63 3.63h6.35a3.63 3.63 0 0 0 3.63 -3.63v-8.16a3.63 3.63 0 0 0 -3.63 -3.63h-0.23'/><rect x='9.05' y='3.5' width='5.89' height='3.4' rx='1.7'/><path d='M9.05 12.34l1.81 1.81 3.63 -3.63'/><path d='M9.05 16.88h5.89'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
