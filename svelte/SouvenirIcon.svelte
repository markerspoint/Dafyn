<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.4 14.51a6.47 6.47 0 1 1 9.2 0'/><path d='M6.83 15.23h10.35a0.96 0.96 0 0 1 0.93 0.73l0.86 3.35a0.96 0.96 0 0 1 -0.93 1.19H5.96a0.96 0.96 0 0 1 -0.93 -1.19l0.86 -3.35a0.96 0.96 0 0 1 0.93 -0.73z'/><path d='M12 6.61l2.39 4.79h-4.79z'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 6.61l2.39 4.79h-4.79z' fill='black' stroke-width='1.4'/><path d='M6.73 15.23h10.54' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='9.96' r='6.47'/><path d='M6.83 15.23h10.35a0.96 0.96 0 0 1 0.93 0.73l0.86 3.35a0.96 0.96 0 0 1 -0.93 1.19H5.96a0.96 0.96 0 0 1 -0.93 -1.19l0.86 -3.35a0.96 0.96 0 0 1 0.93 -0.73z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='12' cy='9.96' r='6.47'/><path d='M6.83 15.23h10.35a0.96 0.96 0 0 1 0.93 0.73l0.86 3.35a0.96 0.96 0 0 1 -0.93 1.19H5.96a0.96 0.96 0 0 1 -0.93 -1.19l0.86 -3.35a0.96 0.96 0 0 1 0.93 -0.73z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.4 14.51a6.47 6.47 0 1 1 9.2 0'/><path d='M6.83 15.23h10.35a0.96 0.96 0 0 1 0.93 0.73l0.86 3.35a0.96 0.96 0 0 1 -0.93 1.19H5.96a0.96 0.96 0 0 1 -0.93 -1.19l0.86 -3.35a0.96 0.96 0 0 1 0.93 -0.73z'/><path d='M12 6.61l2.39 4.79h-4.79z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
