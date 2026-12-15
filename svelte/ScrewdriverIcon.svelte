<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='8.75' y='2' width='6.5' height='10' rx='3.25' transform='rotate(45 12 12)'/><rect x='10.5' y='12' width='3' height='2' rx='0.5' transform='rotate(45 12 12)'/><path d='M12 14v6.5' transform='rotate(45 12 12)'/><path d='M12 5.5v3.5' transform='rotate(45 12 12)'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 5.5v3.5' transform='rotate(45 12 12)' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='8.75' y='2' width='6.5' height='10' rx='3.25' transform='rotate(45 12 12)'/><rect x='10.5' y='12' width='3' height='2' rx='0.5' transform='rotate(45 12 12)'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 14v6.5' transform='rotate(45 12 12)'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='8.75' y='2' width='6.5' height='10' rx='3.25' transform='rotate(45 12 12)'/><rect x='10.5' y='12' width='3' height='2' rx='0.5' transform='rotate(45 12 12)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='8.75' y='2' width='6.5' height='10' rx='3.25' transform='rotate(45 12 12)'/><rect x='10.5' y='12' width='3' height='2' rx='0.5' transform='rotate(45 12 12)'/><path d='M12 14v6.5' transform='rotate(45 12 12)'/><path d='M12 5.5v3.5' transform='rotate(45 12 12)'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
