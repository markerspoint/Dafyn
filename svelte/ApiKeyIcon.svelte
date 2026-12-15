<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='9.75' cy='12' r='3'/><path d='M6 4.75h-.5a1.75 1.75 0 0 0-1.75 1.75v3.25L2.75 12l1 2.25v3.25a1.75 1.75 0 0 0 1.75 1.75H6M18 4.75h.5a1.75 1.75 0 0 1 1.75 1.75v3.25l1 2.25-1 2.25v3.25a1.75 1.75 0 0 1-1.75 1.75H18'/><path d='M12.75 12h4M15.25 12v2.5'/><circle cx='9.75' cy='12' r='1' fill='currentColor' stroke='none'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='9.75' cy='12' r='1.35' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='9.75' cy='12' r='3'/><rect x='12.5' y='11.25' width='4.5' height='1.5' rx='0.75'/><rect x='14.5' y='11.25' width='1.5' height='3.5' rx='0.75'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6 4.75h-.5a1.75 1.75 0 0 0-1.75 1.75v3.25L2.75 12l1 2.25v3.25a1.75 1.75 0 0 0 1.75 1.75H6M18 4.75h.5a1.75 1.75 0 0 1 1.75 1.75v3.25l1 2.25-1 2.25v3.25a1.75 1.75 0 0 1-1.75 1.75H18'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='9.75' cy='12' r='3'/><rect x='12.5' y='11.25' width='4.5' height='1.5' rx='0.75'/><rect x='14.5' y='11.25' width='1.5' height='3.5' rx='0.75'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='9.75' cy='12' r='3'/><path d='M6 4.75h-.5a1.75 1.75 0 0 0-1.75 1.75v3.25L2.75 12l1 2.25v3.25a1.75 1.75 0 0 0 1.75 1.75H6M18 4.75h.5a1.75 1.75 0 0 1 1.75 1.75v3.25l1 2.25-1 2.25v3.25a1.75 1.75 0 0 1-1.75 1.75H18'/><path d='M12.75 12h4M15.25 12v2.5'/><circle cx='9.75' cy='12' r='1' fill='currentColor' stroke='none'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
