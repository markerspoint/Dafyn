<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.75 3.5h10.5a2 2 0 0 1 1.85 1.25 8 8 0 1 1-14.2 0A2 2 0 0 1 6.75 3.5z'/><circle cx='8.75' cy='9' r='.6' fill='currentColor'/><circle cx='12' cy='8' r='.6' fill='currentColor'/><circle cx='15.25' cy='9' r='.6' fill='currentColor'/><circle cx='10' cy='13.25' r='.6' fill='currentColor'/><circle cx='14' cy='13.25' r='.6' fill='currentColor'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='8.75' cy='9' r='1.15' fill='black' stroke='none'/><circle cx='12' cy='8' r='1.15' fill='black' stroke='none'/><circle cx='15.25' cy='9' r='1.15' fill='black' stroke='none'/><circle cx='10' cy='13.25' r='1.15' fill='black' stroke='none'/><circle cx='14' cy='13.25' r='1.15' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.75 3.5h10.5a2 2 0 0 1 1.85 1.25 8 8 0 1 1-14.2 0A2 2 0 0 1 6.75 3.5z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><path d='M6.75 3.5h10.5a2 2 0 0 1 1.85 1.25 8 8 0 1 1-14.2 0A2 2 0 0 1 6.75 3.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.75 3.5h10.5a2 2 0 0 1 1.85 1.25 8 8 0 1 1-14.2 0A2 2 0 0 1 6.75 3.5z'/><circle cx='8.75' cy='9' r='.6' fill='currentColor'/><circle cx='12' cy='8' r='.6' fill='currentColor'/><circle cx='15.25' cy='9' r='.6' fill='currentColor'/><circle cx='10' cy='13.25' r='.6' fill='currentColor'/><circle cx='14' cy='13.25' r='.6' fill='currentColor'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
