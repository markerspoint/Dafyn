<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='6.18' y='3.5' width='11.63' height='17' rx='3.13'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M10.88 17.37h2.24'/><circle cx='9.54' cy='10.88' r='0.98' style='fill:var(--dafyn-secondary,currentColor)' stroke='none'/><circle cx='12' cy='10.88' r='0.98' style='fill:var(--dafyn-secondary,currentColor)' stroke='none'/><circle cx='14.46' cy='10.88' r='0.98' style='fill:var(--dafyn-secondary,currentColor)' stroke='none'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='6.18' y='3.5' width='11.63' height='17' rx='3.13'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.88 17.37h2.24'/><circle cx='9.54' cy='10.88' r='1.25' fill='black' stroke='none'/><circle cx='12' cy='10.88' r='1.25' fill='black' stroke='none'/><circle cx='14.46' cy='10.88' r='1.25' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='6.18' y='3.5' width='11.63' height='17' rx='3.13'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='6.18' y='3.5' width='11.63' height='17' rx='3.13'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='6.18' y='3.5' width='11.63' height='17' rx='3.13'/><path d='M10.88 17.37h2.24'/><circle cx='9.54' cy='10.88' r='0.98' fill='currentColor' stroke='none'/><circle cx='12' cy='10.88' r='0.98' fill='currentColor' stroke='none'/><circle cx='14.46' cy='10.88' r='0.98' fill='currentColor' stroke='none'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
