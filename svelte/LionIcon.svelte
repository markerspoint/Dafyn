<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 5A2.5 2.5 0 0 1 16.5 6.64A2.5 2.5 0 0 1 18.89 10.78A2.5 2.5 0 0 1 18.06 15.5A2.5 2.5 0 0 1 14.39 18.58A2.5 2.5 0 0 1 9.61 18.58A2.5 2.5 0 0 1 5.94 15.5A2.5 2.5 0 0 1 5.11 10.78A2.5 2.5 0 0 1 7.5 6.64A2.5 2.5 0 0 1 12 5z'/><circle cx='12' cy='12.25' r='4.25'/><path d='M11.25 14h1.5'/><path d='M10.4 11.4v0.01M13.6 11.4v0.01'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12.25' r='4.25'/><path d='M11.25 14h1.5'/><path d='M10.4 11.4v0.01M13.6 11.4v0.01'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 5A2.5 2.5 0 0 1 16.5 6.64A2.5 2.5 0 0 1 18.89 10.78A2.5 2.5 0 0 1 18.06 15.5A2.5 2.5 0 0 1 14.39 18.58A2.5 2.5 0 0 1 9.61 18.58A2.5 2.5 0 0 1 5.94 15.5A2.5 2.5 0 0 1 5.11 10.78A2.5 2.5 0 0 1 7.5 6.64A2.5 2.5 0 0 1 12 5z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><path d='M12 5A2.5 2.5 0 0 1 16.5 6.64A2.5 2.5 0 0 1 18.89 10.78A2.5 2.5 0 0 1 18.06 15.5A2.5 2.5 0 0 1 14.39 18.58A2.5 2.5 0 0 1 9.61 18.58A2.5 2.5 0 0 1 5.94 15.5A2.5 2.5 0 0 1 5.11 10.78A2.5 2.5 0 0 1 7.5 6.64A2.5 2.5 0 0 1 12 5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 5A2.5 2.5 0 0 1 16.5 6.64A2.5 2.5 0 0 1 18.89 10.78A2.5 2.5 0 0 1 18.06 15.5A2.5 2.5 0 0 1 14.39 18.58A2.5 2.5 0 0 1 9.61 18.58A2.5 2.5 0 0 1 5.94 15.5A2.5 2.5 0 0 1 5.11 10.78A2.5 2.5 0 0 1 7.5 6.64A2.5 2.5 0 0 1 12 5z'/><circle cx='12' cy='12.25' r='4.25'/><path d='M11.25 14h1.5'/><path d='M10.4 11.4v0.01M13.6 11.4v0.01'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
