<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.29' y='8.75' width='13.42' height='11.18' rx='3.36'/><circle cx='12' cy='5.4' r='1.34'/><path d='M12 6.74V8.75M3.5 13v3.13M20.5 13v3.13'/><circle cx='9.54' cy='13.23' r='1.07' fill='currentColor' stroke='none'/><circle cx='14.46' cy='13.23' r='1.07' fill='currentColor' stroke='none'/><path d='M10.21 16.58h3.58'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='9.54' cy='13.23' r='1.25' fill='black' stroke='none'/><circle cx='14.46' cy='13.23' r='1.25' fill='black' stroke='none'/><path d='M10.21 16.58h3.58'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.29' y='8.75' width='13.42' height='11.18' rx='3.36'/><circle cx='12' cy='5.4' r='1.34'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 6.74V8.75M3.5 13v3.13M20.5 13v3.13'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='5.29' y='8.75' width='13.42' height='11.18' rx='3.36'/><circle cx='12' cy='5.4' r='1.34'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.29' y='8.75' width='13.42' height='11.18' rx='3.36'/><circle cx='12' cy='5.4' r='1.34'/><path d='M12 6.74V8.75M3.5 13v3.13M20.5 13v3.13'/><circle cx='9.54' cy='13.23' r='1.07' fill='currentColor' stroke='none'/><circle cx='14.46' cy='13.23' r='1.07' fill='currentColor' stroke='none'/><path d='M10.21 16.58h3.58'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
