<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse cx='12' cy='17.05' rx='8.04' ry='3.45'/><ellipse cx='12' cy='10.85' rx='5.51' ry='2.53'/><ellipse cx='12' cy='5.8' rx='3.45' ry='2.3'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><ellipse cx='12' cy='17.05' rx='8.04' ry='3.45'/><ellipse cx='12' cy='10.85' rx='5.51' ry='2.53'/><ellipse cx='12' cy='5.8' rx='3.45' ry='2.3'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse cx='12' cy='10.85' rx='5.51' ry='2.53' stroke-width='4' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse cx='12' cy='17.05' rx='8.04' ry='3.45'/><ellipse cx='12' cy='10.85' rx='5.51' ry='2.53'/><ellipse cx='12' cy='5.8' rx='3.45' ry='2.3'/></g></g><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse cx='12' cy='10.85' rx='5.51' ry='2.53'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><ellipse cx='12' cy='17.05' rx='8.04' ry='3.45'/><ellipse cx='12' cy='10.85' rx='5.51' ry='2.53'/><ellipse cx='12' cy='5.8' rx='3.45' ry='2.3'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse cx='12' cy='17.05' rx='8.04' ry='3.45'/><ellipse cx='12' cy='10.85' rx='5.51' ry='2.53'/><ellipse cx='12' cy='5.8' rx='3.45' ry='2.3'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
