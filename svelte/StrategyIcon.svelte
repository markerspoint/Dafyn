<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='3.5' width='17' height='17' rx='5'/><path d='M7.25 7.25l2.5 2.5M9.75 7.25l-2.5 2.5'/><circle cx='15.75' cy='16' r='1.5'/><path d='M12 8.5h1a2.75 2.75 0 0 1 2.75 2.75v1.25M14.25 11.25l1.5 1.5 1.5-1.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.25 7.25l2.5 2.5M9.75 7.25l-2.5 2.5'/><circle cx='15.75' cy='16' r='1.5'/><path d='M12 8.5h1a2.75 2.75 0 0 1 2.75 2.75v1.25M14.25 11.25l1.5 1.5 1.5-1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='3.5' width='17' height='17' rx='5'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><rect x='3.5' y='3.5' width='17' height='17' rx='5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='3.5' width='17' height='17' rx='5'/><path d='M7.25 7.25l2.5 2.5M9.75 7.25l-2.5 2.5'/><circle cx='15.75' cy='16' r='1.5'/><path d='M12 8.5h1a2.75 2.75 0 0 1 2.75 2.75v1.25M14.25 11.25l1.5 1.5 1.5-1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
