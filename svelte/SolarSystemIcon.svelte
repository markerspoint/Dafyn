<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='3.5'/><circle cx='5.49' cy='17.46' r='1.5'/><circle cx='18.51' cy='6.54' r='2.1'/><path d='M19.99 9.09A8.5 8.5 0 0 1 7.25 19.05M4.23 15.46A8.5 8.5 0 0 1 16.25 4.64'/><circle cx='12' cy='12' r='.5' fill='currentColor'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='1' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='3.5'/><circle cx='5.49' cy='17.46' r='1.5'/><circle cx='18.51' cy='6.54' r='2.1'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M19.99 9.09A8.5 8.5 0 0 1 7.25 19.05M4.23 15.46A8.5 8.5 0 0 1 16.25 4.64'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><circle cx='12' cy='12' r='3.5'/><circle cx='5.49' cy='17.46' r='1.5'/><circle cx='18.51' cy='6.54' r='2.1'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='3.5'/><circle cx='5.49' cy='17.46' r='1.5'/><circle cx='18.51' cy='6.54' r='2.1'/><path d='M19.99 9.09A8.5 8.5 0 0 1 7.25 19.05M4.23 15.46A8.5 8.5 0 0 1 16.25 4.64'/><circle cx='12' cy='12' r='.5' fill='currentColor'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
