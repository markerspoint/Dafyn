<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='6.75' y='2.75' width='10.5' height='5.75' rx='2.25' transform='rotate(45 12 12) translate(1.25 -.5)'/><path d='M12 8.5v9.5' transform='rotate(45 12 12) translate(1.25 -.5)'/><rect x='3' y='18' width='9.5' height='3' rx='1.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.75 2.75v5.75M14.25 2.75v5.75' transform='rotate(45 12 12) translate(1.25 -.5)' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='6.75' y='2.75' width='10.5' height='5.75' rx='2.25' transform='rotate(45 12 12) translate(1.25 -.5)'/><rect x='3' y='18' width='9.5' height='3' rx='1.5'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 8.5v9.5' transform='rotate(45 12 12) translate(1.25 -.5)'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='6.75' y='2.75' width='10.5' height='5.75' rx='2.25' transform='rotate(45 12 12) translate(1.25 -.5)'/><rect x='3' y='18' width='9.5' height='3' rx='1.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='6.75' y='2.75' width='10.5' height='5.75' rx='2.25' transform='rotate(45 12 12) translate(1.25 -.5)'/><path d='M12 8.5v9.5' transform='rotate(45 12 12) translate(1.25 -.5)'/><rect x='3' y='18' width='9.5' height='3' rx='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
