<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.75' y='4' width='14' height='8' rx='3' transform='rotate(15 9.75 8)'/><rect x='18.75' y='13.25' width='2.75' height='7.75' rx='1.38'/><path d='M12 13.75v1.75a2.25 2.25 0 0 0 2.25 2.25h4.5'/><circle cx='6.5' cy='8' r='1.1' fill='currentColor' stroke='none' transform='rotate(15 9.75 8)'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6.5' cy='8' r='1.5' fill='black' stroke='none' transform='rotate(15 9.75 8)'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.75' y='4' width='14' height='8' rx='3' transform='rotate(15 9.75 8)'/><rect x='18.75' y='13.25' width='2.75' height='7.75' rx='1.38'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 13.75v1.75a2.25 2.25 0 0 0 2.25 2.25h4.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='2.75' y='4' width='14' height='8' rx='3' transform='rotate(15 9.75 8)'/><rect x='18.75' y='13.25' width='2.75' height='7.75' rx='1.38'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.75' y='4' width='14' height='8' rx='3' transform='rotate(15 9.75 8)'/><rect x='18.75' y='13.25' width='2.75' height='7.75' rx='1.38'/><path d='M12 13.75v1.75a2.25 2.25 0 0 0 2.25 2.25h4.5'/><circle cx='6.5' cy='8' r='1.1' fill='currentColor' stroke='none' transform='rotate(15 9.75 8)'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
