<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='6.18' y='6.41' width='11.63' height='11.18' rx='3.58'/><path d='M9.09 6.41l0.36 -1.92A1.21 1.21 0 0 1 10.66 3.5h2.68a1.21 1.21 0 0 1 1.21 0.98l0.36 1.92'/><path d='M9.09 17.59l0.36 1.92a1.21 1.21 0 0 0 1.21 0.98h2.68a1.21 1.21 0 0 0 1.21 -0.98l0.36 -1.92'/><path d='M12 9.76V12l1.57 1.12'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 9.76V12l1.57 1.12'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='6.18' y='6.41' width='11.63' height='11.18' rx='3.58'/><path d='M9.09 6.41l0.36 -1.92A1.21 1.21 0 0 1 10.66 3.5h2.68a1.21 1.21 0 0 1 1.21 0.98l0.36 1.92z'/><path d='M9.09 17.59l0.36 1.92a1.21 1.21 0 0 0 1.21 0.98h2.68a1.21 1.21 0 0 0 1.21 -0.98l0.36 -1.92z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='6.18' y='6.41' width='11.63' height='11.18' rx='3.58'/><path d='M9.09 6.41l0.36 -1.92A1.21 1.21 0 0 1 10.66 3.5h2.68a1.21 1.21 0 0 1 1.21 0.98l0.36 1.92z'/><path d='M9.09 17.59l0.36 1.92a1.21 1.21 0 0 0 1.21 0.98h2.68a1.21 1.21 0 0 0 1.21 -0.98l0.36 -1.92z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='6.18' y='6.41' width='11.63' height='11.18' rx='3.58'/><path d='M9.09 6.41l0.36 -1.92A1.21 1.21 0 0 1 10.66 3.5h2.68a1.21 1.21 0 0 1 1.21 0.98l0.36 1.92'/><path d='M9.09 17.59l0.36 1.92a1.21 1.21 0 0 0 1.21 0.98h2.68a1.21 1.21 0 0 0 1.21 -0.98l0.36 -1.92'/><path d='M12 9.76V12l1.57 1.12'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
