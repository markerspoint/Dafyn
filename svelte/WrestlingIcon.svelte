<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.17 9.32H5.74a2.24 2.24 0 0 0 -2.24 2.24v0.89A2.24 2.24 0 0 0 5.74 14.68h1.43M16.83 9.32H18.26a2.24 2.24 0 0 1 2.24 2.24v0.89A2.24 2.24 0 0 1 18.26 14.68h-1.43'/><ellipse cx='12' cy='12' rx='5.14' ry='6.26'/><path d='M12 9.54 12.68 11.28 14.55 11.39 13.11 12.58 13.57 14.4 12 13.39 10.43 14.4 10.89 12.58 9.45 11.39 11.32 11.28z'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='3.5' y='9.32' width='17' height='5.37' rx='2.24'/><ellipse cx='12' cy='12' rx='5.14' ry='6.26'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse cx='12' cy='12' rx='5.14' ry='6.26' stroke-width='1.5'/><path d='M12 9.54 12.68 11.28 14.55 11.39 13.11 12.58 13.57 14.4 12 13.39 10.43 14.4 10.89 12.58 9.45 11.39 11.32 11.28z' fill='black' stroke-width='1'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='9.32' width='17' height='5.37' rx='2.24'/><ellipse cx='12' cy='12' rx='5.14' ry='6.26'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.5' y='9.32' width='17' height='5.37' rx='2.24'/><ellipse cx='12' cy='12' rx='5.14' ry='6.26'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.17 9.32H5.74a2.24 2.24 0 0 0 -2.24 2.24v0.89A2.24 2.24 0 0 0 5.74 14.68h1.43M16.83 9.32H18.26a2.24 2.24 0 0 1 2.24 2.24v0.89A2.24 2.24 0 0 1 18.26 14.68h-1.43'/><ellipse cx='12' cy='12' rx='5.14' ry='6.26'/><path d='M12 9.54 12.68 11.28 14.55 11.39 13.11 12.58 13.57 14.4 12 13.39 10.43 14.4 10.89 12.58 9.45 11.39 11.32 11.28z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
