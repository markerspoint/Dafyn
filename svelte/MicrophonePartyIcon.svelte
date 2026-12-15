<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='15' cy='8.75' r='4.75'/><rect x='6.75' y='10.5' width='3.5' height='9' rx='1.75' transform='rotate(45 8.5 15)'/><path d='M12.25 6l5.5 5.5'/><circle cx='5' cy='5.5' r='1' fill='currentColor' stroke='none'/><circle cx='8.5' cy='3.25' r='1' fill='currentColor' stroke='none'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.95 14.39A6 6 0 0 1 9.36 10.8' stroke-width='1.6'/><path d='M12.6 6.35l4.8 4.8' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='15' cy='8.75' r='4.75'/><rect x='6.75' y='10.5' width='3.5' height='9' rx='1.75' transform='rotate(45 8.5 15)'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='5' cy='5.5' r='1' fill='currentColor' stroke='none'/><circle cx='8.5' cy='3.25' r='1' fill='currentColor' stroke='none'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='15' cy='8.75' r='4.75'/><rect x='6.75' y='10.5' width='3.5' height='9' rx='1.75' transform='rotate(45 8.5 15)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='15' cy='8.75' r='4.75'/><rect x='6.75' y='10.5' width='3.5' height='9' rx='1.75' transform='rotate(45 8.5 15)'/><path d='M12.25 6l5.5 5.5'/><circle cx='5' cy='5.5' r='1' fill='currentColor' stroke='none'/><circle cx='8.5' cy='3.25' r='1' fill='currentColor' stroke='none'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
