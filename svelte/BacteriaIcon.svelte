<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='7.25' y='2.75' width='9.5' height='14.5' rx='4.75' transform='rotate(-45 12 12)'/><path d='M12 17.25c0 1 1.25 1.5 1.25 2.5S12 21.25 12 22.25' transform='rotate(-45 12 12)'/><circle cx='12' cy='8' r='.75' fill='currentColor' transform='rotate(-45 12 12)'/><circle cx='12' cy='12' r='.75' fill='currentColor' transform='rotate(-45 12 12)'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='8' r='1.15' fill='black' stroke='none' transform='rotate(-45 12 12)'/><circle cx='12' cy='12' r='1.15' fill='black' stroke='none' transform='rotate(-45 12 12)'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='7.25' y='2.75' width='9.5' height='14.5' rx='4.75' transform='rotate(-45 12 12)'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 17.25c0 1 1.25 1.5 1.25 2.5S12 21.25 12 22.25' transform='rotate(-45 12 12)'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='7.25' y='2.75' width='9.5' height='14.5' rx='4.75' transform='rotate(-45 12 12)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='7.25' y='2.75' width='9.5' height='14.5' rx='4.75' transform='rotate(-45 12 12)'/><path d='M12 17.25c0 1 1.25 1.5 1.25 2.5S12 21.25 12 22.25' transform='rotate(-45 12 12)'/><circle cx='12' cy='8' r='.75' fill='currentColor' transform='rotate(-45 12 12)'/><circle cx='12' cy='12' r='.75' fill='currentColor' transform='rotate(-45 12 12)'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
