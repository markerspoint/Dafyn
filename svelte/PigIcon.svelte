<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.86 8.09 5.21 4.26a0.58 0.58 0 0 1 0.73 -0.73L9.58 6.37M17.14 8.09 18.79 4.26a0.58 0.58 0 0 0 -0.73 -0.73L14.42 6.37'/><circle cx='12' cy='13.23' r='7.27'/><ellipse cx='12' cy='15.41' rx='3.15' ry='2.18'/><path d='M11.03 15.41v0.01M12.97 15.41v0.01'/><path d='M8.85 11.05v0.24M15.15 11.05v0.24'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse cx='12' cy='15.41' rx='3.15' ry='2.18'/><path d='M11.03 15.41v0.01M12.97 15.41v0.01'/><path d='M8.85 11.05v0.24M15.15 11.05v0.24'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.86 8.09 5.21 4.26a0.58 0.58 0 0 1 0.73 -0.73L9.58 6.37z'/><path d='M17.14 8.09 18.79 4.26a0.58 0.58 0 0 0 -0.73 -0.73L14.42 6.37z'/><circle cx='12' cy='13.23' r='7.27'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M6.86 8.09 5.21 4.26a0.58 0.58 0 0 1 0.73 -0.73L9.58 6.37z'/><path d='M17.14 8.09 18.79 4.26a0.58 0.58 0 0 0 -0.73 -0.73L14.42 6.37z'/><circle cx='12' cy='13.23' r='7.27'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.86 8.09 5.21 4.26a0.58 0.58 0 0 1 0.73 -0.73L9.58 6.37M17.14 8.09 18.79 4.26a0.58 0.58 0 0 0 -0.73 -0.73L14.42 6.37'/><circle cx='12' cy='13.23' r='7.27'/><ellipse cx='12' cy='15.41' rx='3.15' ry='2.18'/><path d='M11.03 15.41v0.01M12.97 15.41v0.01'/><path d='M8.85 11.05v0.24M15.15 11.05v0.24'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
