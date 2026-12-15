<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6.86' cy='14.24' r='3.36'/><circle cx='17.14' cy='14.24' r='3.36'/><path d='M6.86 14.24 9.76 8.43h5.14l2.24 5.82M9.76 8.43l2.01 5.82h-4.92M11.78 14.24 14.91 8.43M9.76 8.43V6.86M8.64 6.86h2.24M14.91 8.43l-0.67 -2.01h1.79'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><circle cx='6.86' cy='14.24' r='3.36'/><circle cx='17.14' cy='14.24' r='3.36'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6.86' cy='14.24' r='1.34' fill='black'/><circle cx='17.14' cy='14.24' r='1.34' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6.86' cy='14.24' r='3.36'/><circle cx='17.14' cy='14.24' r='3.36'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.86 14.24 9.76 8.43h5.14l2.24 5.82M9.76 8.43l2.01 5.82h-4.92M11.78 14.24 14.91 8.43M9.76 8.43V6.86M8.64 6.86h2.24M14.91 8.43l-0.67 -2.01h1.79'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='6.86' cy='14.24' r='3.36'/><circle cx='17.14' cy='14.24' r='3.36'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6.86' cy='14.24' r='3.36'/><circle cx='17.14' cy='14.24' r='3.36'/><path d='M6.86 14.24 9.76 8.43h5.14l2.24 5.82M9.76 8.43l2.01 5.82h-4.92M11.78 14.24 14.91 8.43M9.76 8.43V6.86M8.64 6.86h2.24M14.91 8.43l-0.67 -2.01h1.79'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
