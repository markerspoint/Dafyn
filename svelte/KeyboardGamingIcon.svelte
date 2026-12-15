<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.5' y='5.5' width='19' height='13' rx='3.5'/><circle cx='8.75' cy='9.5' r='0.95' fill='currentColor' stroke='none'/><circle cx='6' cy='12.5' r='0.95' fill='currentColor' stroke='none'/><circle cx='8.75' cy='12.5' r='0.95' fill='currentColor' stroke='none'/><circle cx='11.5' cy='12.5' r='0.95' fill='currentColor' stroke='none'/><path d='M14.5 15.25h3'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='8.75' cy='9.5' r='1.1' fill='black' stroke='none'/><circle cx='6' cy='12.5' r='1.1' fill='black' stroke='none'/><circle cx='8.75' cy='12.5' r='1.1' fill='black' stroke='none'/><circle cx='11.5' cy='12.5' r='1.1' fill='black' stroke='none'/><path d='M14.5 15.25h3'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.5' y='5.5' width='19' height='13' rx='3.5'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='2.5' y='5.5' width='19' height='13' rx='3.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.5' y='5.5' width='19' height='13' rx='3.5'/><circle cx='8.75' cy='9.5' r='0.95' fill='currentColor' stroke='none'/><circle cx='6' cy='12.5' r='0.95' fill='currentColor' stroke='none'/><circle cx='8.75' cy='12.5' r='0.95' fill='currentColor' stroke='none'/><circle cx='11.5' cy='12.5' r='0.95' fill='currentColor' stroke='none'/><path d='M14.5 15.25h3'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
