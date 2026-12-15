<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.03 8.15a3.11 3.11 0 0 1 5.94 0'/><circle cx='12' cy='14.04' r='6.46'/><path d='M12 8.05v11.97'/><path d='M10.32 5.42 9.13 3.5M13.68 5.42 14.87 3.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M8.89 12.36v0.01M15.11 12.36v0.01M8.89 16.43v0.01M15.11 16.43v0.01'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M8.89 8.15a3.11 3.11 0 0 1 6.23 0z'/><circle cx='12' cy='14.04' r='6.46'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.65 8.53a6.46 6.46 0 0 1 6.7 0' stroke-width='1.5'/><path d='M12 8.05v11.97'/><path d='M8.89 12.36v0.01M15.11 12.36v0.01M8.89 16.43v0.01M15.11 16.43v0.01'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.89 8.15a3.11 3.11 0 0 1 6.23 0z'/><circle cx='12' cy='14.04' r='6.46'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.32 5.42 9.13 3.5M13.68 5.42 14.87 3.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M8.89 8.15a3.11 3.11 0 0 1 6.23 0z'/><circle cx='12' cy='14.04' r='6.46'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.03 8.15a3.11 3.11 0 0 1 5.94 0'/><circle cx='12' cy='14.04' r='6.46'/><path d='M12 8.05v11.97'/><path d='M8.89 12.36v0.01M15.11 12.36v0.01M8.89 16.43v0.01M15.11 16.43v0.01'/><path d='M10.32 5.42 9.13 3.5M13.68 5.42 14.87 3.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
