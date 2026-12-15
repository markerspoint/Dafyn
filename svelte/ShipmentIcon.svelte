<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.5 16.25h-.25a1.5 1.5 0 0 1-1.5-1.5v-7.5a2.5 2.5 0 0 1 2.5-2.5h6.5a2.5 2.5 0 0 1 2.5 2.5v9M9.5 16.25h5M14.25 8.5h3.2c.55 0 1.05.25 1.4.7l2 2.65c.25.3.4.7.4 1.1v2.55c0 .4-.35.75-.75.75h-.75'/><circle cx='7' cy='17' r='2'/><circle cx='17' cy='17' r='2'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='7' cy='17' r='3.75' stroke-width='1.5'/><circle cx='17' cy='17' r='3.75' stroke-width='1.5'/><path d='M14.25 9v6' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.75' y='4.75' width='11.5' height='11.5' rx='2.5'/><path d='M14.25 8.5h3.2c.55 0 1.05.25 1.4.7l2 2.65c.25.3.4.7.4 1.1v2.55c0 .4-.35.75-.75.75h-6.25z'/><circle cx='7' cy='17' r='2'/><circle cx='17' cy='17' r='2'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='2.75' y='4.75' width='11.5' height='11.5' rx='2.5'/><path d='M14.25 8.5h3.2c.55 0 1.05.25 1.4.7l2 2.65c.25.3.4.7.4 1.1v2.55c0 .4-.35.75-.75.75h-6.25z'/><circle cx='7' cy='17' r='2'/><circle cx='17' cy='17' r='2'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.5 16.25h-.25a1.5 1.5 0 0 1-1.5-1.5v-7.5a2.5 2.5 0 0 1 2.5-2.5h6.5a2.5 2.5 0 0 1 2.5 2.5v9M9.5 16.25h5M14.25 8.5h3.2c.55 0 1.05.25 1.4.7l2 2.65c.25.3.4.7.4 1.1v2.55c0 .4-.35.75-.75.75h-.75'/><circle cx='7' cy='17' r='2'/><circle cx='17' cy='17' r='2'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
