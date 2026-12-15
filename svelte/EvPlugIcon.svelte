<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.75 3.5h10.5a2 2 0 0 1 1.85 1.25 8 8 0 1 1-14.2 0A2 2 0 0 1 6.75 3.5z'/><path d='M12 17.5V21'/><circle cx='8.5' cy='8.75' r='.85' fill='currentColor'/><circle cx='15.5' cy='8.75' r='.85' fill='currentColor'/><circle cx='9.5' cy='13.5' r='.85' fill='currentColor'/><circle cx='14.5' cy='13.5' r='.85' fill='currentColor'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='8.5' cy='8.75' r='1.6' fill='black' stroke='none'/><circle cx='15.5' cy='8.75' r='1.6' fill='black' stroke='none'/><circle cx='9.5' cy='13.5' r='1.6' fill='black' stroke='none'/><circle cx='14.5' cy='13.5' r='1.6' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.75 3.5h10.5a2 2 0 0 1 1.85 1.25 8 8 0 1 1-14.2 0A2 2 0 0 1 6.75 3.5z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 17.5V21'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M6.75 3.5h10.5a2 2 0 0 1 1.85 1.25 8 8 0 1 1-14.2 0A2 2 0 0 1 6.75 3.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.75 3.5h10.5a2 2 0 0 1 1.85 1.25 8 8 0 1 1-14.2 0A2 2 0 0 1 6.75 3.5z'/><path d='M12 17.5V21'/><circle cx='8.5' cy='8.75' r='.85' fill='currentColor'/><circle cx='15.5' cy='8.75' r='.85' fill='currentColor'/><circle cx='9.5' cy='13.5' r='.85' fill='currentColor'/><circle cx='14.5' cy='13.5' r='.85' fill='currentColor'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
