<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 11.25A3.75 3.75 0 0 1 7.25 7.5H13.25A3.75 3.75 0 0 1 17 11.25V14.25A3.75 3.75 0 0 1 13.25 18H12.75L10.25 21L7.75 18H7.25A3.75 3.75 0 0 1 3.5 14.25z'/><path d='M7.5 3.5h9.25a3.75 3.75 0 0 1 3.75 3.75v7.25'/><circle cx='7.25' cy='12.75' r='0.6' fill='currentColor'/><circle cx='10.25' cy='12.75' r='0.6' fill='currentColor'/><circle cx='13.25' cy='12.75' r='0.6' fill='currentColor'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='7.25' cy='12.75' r='1.15' fill='black' stroke='none'/><circle cx='10.25' cy='12.75' r='1.15' fill='black' stroke='none'/><circle cx='13.25' cy='12.75' r='1.15' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 11.25A3.75 3.75 0 0 1 7.25 7.5H13.25A3.75 3.75 0 0 1 17 11.25V14.25A3.75 3.75 0 0 1 13.25 18H12.75L10.25 21L7.75 18H7.25A3.75 3.75 0 0 1 3.5 14.25z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.5 3.5h9.25a3.75 3.75 0 0 1 3.75 3.75v7.25'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\"><path d='M3.5 11.25A3.75 3.75 0 0 1 7.25 7.5H13.25A3.75 3.75 0 0 1 17 11.25V14.25A3.75 3.75 0 0 1 13.25 18H12.75L10.25 21L7.75 18H7.25A3.75 3.75 0 0 1 3.5 14.25z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 11.25A3.75 3.75 0 0 1 7.25 7.5H13.25A3.75 3.75 0 0 1 17 11.25V14.25A3.75 3.75 0 0 1 13.25 18H12.75L10.25 21L7.75 18H7.25A3.75 3.75 0 0 1 3.5 14.25z'/><path d='M7.5 3.5h9.25a3.75 3.75 0 0 1 3.75 3.75v7.25'/><circle cx='7.25' cy='12.75' r='0.6' fill='currentColor'/><circle cx='10.25' cy='12.75' r='0.6' fill='currentColor'/><circle cx='13.25' cy='12.75' r='0.6' fill='currentColor'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
