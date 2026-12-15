<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='6.18' width='17' height='11.63' rx='3.13'/><circle cx='9.09' cy='9.76' r='0.85' fill='currentColor' stroke='none'/><circle cx='6.63' cy='12.45' r='0.85' fill='currentColor' stroke='none'/><circle cx='9.09' cy='12.45' r='0.85' fill='currentColor' stroke='none'/><circle cx='11.55' cy='12.45' r='0.85' fill='currentColor' stroke='none'/><path d='M14.24 14.91h2.68'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='9.09' cy='9.76' r='0.98' fill='black' stroke='none'/><circle cx='6.63' cy='12.45' r='0.98' fill='black' stroke='none'/><circle cx='9.09' cy='12.45' r='0.98' fill='black' stroke='none'/><circle cx='11.55' cy='12.45' r='0.98' fill='black' stroke='none'/><path d='M14.24 14.91h2.68'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='6.18' width='17' height='11.63' rx='3.13'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.5' y='6.18' width='17' height='11.63' rx='3.13'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='6.18' width='17' height='11.63' rx='3.13'/><circle cx='9.09' cy='9.76' r='0.85' fill='currentColor' stroke='none'/><circle cx='6.63' cy='12.45' r='0.85' fill='currentColor' stroke='none'/><circle cx='9.09' cy='12.45' r='0.85' fill='currentColor' stroke='none'/><circle cx='11.55' cy='12.45' r='0.85' fill='currentColor' stroke='none'/><path d='M14.24 14.91h2.68'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
