<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.5' y='7.5' width='15' height='12.5' rx='3.75'/><circle cx='12' cy='3.75' r='1.5'/><path d='M12 5.25V7.5M2.5 12.25v3.5M21.5 12.25v3.5'/><circle cx='9.25' cy='12.5' r='1.2' fill='currentColor' stroke='none'/><circle cx='14.75' cy='12.5' r='1.2' fill='currentColor' stroke='none'/><path d='M10 16.25h4'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='9.25' cy='12.5' r='1.4' fill='black' stroke='none'/><circle cx='14.75' cy='12.5' r='1.4' fill='black' stroke='none'/><path d='M10 16.25h4'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.5' y='7.5' width='15' height='12.5' rx='3.75'/><circle cx='12' cy='3.75' r='1.5'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 5.25V7.5M2.5 12.25v3.5M21.5 12.25v3.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='4.5' y='7.5' width='15' height='12.5' rx='3.75'/><circle cx='12' cy='3.75' r='1.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.5' y='7.5' width='15' height='12.5' rx='3.75'/><circle cx='12' cy='3.75' r='1.5'/><path d='M12 5.25V7.5M2.5 12.25v3.5M21.5 12.25v3.5'/><circle cx='9.25' cy='12.5' r='1.2' fill='currentColor' stroke='none'/><circle cx='14.75' cy='12.5' r='1.2' fill='currentColor' stroke='none'/><path d='M10 16.25h4'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
