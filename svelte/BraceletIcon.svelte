<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse cx='12' cy='8.32' rx='8.5' ry='4.59'/><path d='M12 20.27 9.61 17.74a1.47 1.47 0 0 1 2.39 -1.75 1.47 1.47 0 0 1 2.39 1.75z'/><path d='M12 12.92v2.53'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><ellipse cx='12' cy='7.63' rx='5.97' ry='2.3'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><ellipse cx='12' cy='8.32' rx='8.5' ry='4.59'/><path d='M12 20.27 9.61 17.74a1.47 1.47 0 0 1 2.39 -1.75 1.47 1.47 0 0 1 2.39 1.75z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse cx='12' cy='7.63' rx='5.97' ry='2.3' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse cx='12' cy='8.32' rx='8.5' ry='4.59'/><path d='M12 20.27 9.61 17.74a1.47 1.47 0 0 1 2.39 -1.75 1.47 1.47 0 0 1 2.39 1.75z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 12.92v2.53'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><ellipse cx='12' cy='8.32' rx='8.5' ry='4.59'/><path d='M12 20.27 9.61 17.74a1.47 1.47 0 0 1 2.39 -1.75 1.47 1.47 0 0 1 2.39 1.75z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse cx='12' cy='8.32' rx='8.5' ry='4.59'/><ellipse cx='12' cy='7.63' rx='5.97' ry='2.3'/><path d='M12 20.27 9.61 17.74a1.47 1.47 0 0 1 2.39 -1.75 1.47 1.47 0 0 1 2.39 1.75z'/><path d='M12 12.92v2.53'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
