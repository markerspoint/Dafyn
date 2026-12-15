<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='5.11' width='17' height='13.78' rx='3.22'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><circle cx='9.01' cy='10.39' r='1.61'/><path d='M6.49 15.91c0.37 -1.24 1.38 -2.07 2.53 -2.07s2.16 0.83 2.53 2.07M14.3 10.62h2.76M14.3 13.84h2.76'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='3.5' y='5.11' width='17' height='13.78' rx='3.22'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='9.01' cy='10.39' r='1.61' fill='black'/><path d='M6.49 15.91c0.37 -1.24 1.38 -2.07 2.53 -2.07s2.16 0.83 2.53 2.07M14.3 10.62h2.76M14.3 13.84h2.76'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='5.11' width='17' height='13.78' rx='3.22'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.5' y='5.11' width='17' height='13.78' rx='3.22'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='5.11' width='17' height='13.78' rx='3.22'/><circle cx='9.01' cy='10.39' r='1.61'/><path d='M6.49 15.91c0.37 -1.24 1.38 -2.07 2.53 -2.07s2.16 0.83 2.53 2.07M14.3 10.62h2.76M14.3 13.84h2.76'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
