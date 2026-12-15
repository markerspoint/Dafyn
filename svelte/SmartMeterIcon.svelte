<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.3' y='4.25' width='13.41' height='15.5' rx='3.77'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><rect x='8.23' y='7.39' width='7.54' height='3.98' rx='1.05'/><path d='M9.7 15.35a3.35 3.35 0 0 1 4.61 0'/><circle cx='12' cy='17.03' r='0.42' style='fill:var(--dafyn-secondary,currentColor)'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='5.3' y='4.25' width='13.41' height='15.5' rx='3.77'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='8.23' y='7.39' width='7.54' height='3.98' rx='1.05' fill='black' stroke-width='1.25'/><path d='M9.7 15.35a3.35 3.35 0 0 1 4.61 0' stroke-width='1.75'/><circle cx='12' cy='17.03' r='0.84' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.3' y='4.25' width='13.41' height='15.5' rx='3.77'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='5.3' y='4.25' width='13.41' height='15.5' rx='3.77'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.3' y='4.25' width='13.41' height='15.5' rx='3.77'/><rect x='8.23' y='7.39' width='7.54' height='3.98' rx='1.05'/><path d='M9.7 15.35a3.35 3.35 0 0 1 4.61 0'/><circle cx='12' cy='17.03' r='0.42' fill='currentColor'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
