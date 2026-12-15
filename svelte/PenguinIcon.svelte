<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 2.75c3.5 0 5.5 3 5.5 7v5.5c0 3.5-2.25 5.75-5.5 5.75s-5.5-2.25-5.5-5.75v-5.5c0-4 2-7 5.5-7z'/><ellipse cx='12' cy='15' rx='3' ry='4'/><path d='M11.25 9.75h1.5'/><path d='M10.25 7.25v0.01M13.75 7.25v0.01'/><path d='M6.5 11.5 4 15.5M17.5 11.5l2.5 4'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse cx='12' cy='15' rx='3' ry='4' fill='black'/><path d='M11.25 9.75h1.5'/><path d='M10.25 7.25v0.01M13.75 7.25v0.01'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 2.75c3.5 0 5.5 3 5.5 7v5.5c0 3.5-2.25 5.75-5.5 5.75s-5.5-2.25-5.5-5.75v-5.5c0-4 2-7 5.5-7z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.5 11.5 4 15.5M17.5 11.5l2.5 4'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 2.75c3.5 0 5.5 3 5.5 7v5.5c0 3.5-2.25 5.75-5.5 5.75s-5.5-2.25-5.5-5.75v-5.5c0-4 2-7 5.5-7z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 2.75c3.5 0 5.5 3 5.5 7v5.5c0 3.5-2.25 5.75-5.5 5.75s-5.5-2.25-5.5-5.75v-5.5c0-4 2-7 5.5-7z'/><ellipse cx='12' cy='15' rx='3' ry='4'/><path d='M11.25 9.75h1.5'/><path d='M10.25 7.25v0.01M13.75 7.25v0.01'/><path d='M6.5 11.5 4 15.5M17.5 11.5l2.5 4'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
