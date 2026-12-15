<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='5.5'/><path d='M17.08 14.1L19.85 15.25M14.1 17.08L15.25 19.85M9.9 17.08L8.75 19.85M6.92 14.1L4.15 15.25M6.92 9.9L4.15 8.75M9.9 6.92L8.75 4.15M14.1 6.92L15.25 4.15M17.08 9.9L19.85 8.75'/><circle cx='10.4' cy='10.75' r='1.1' fill='currentColor' stroke='none'/><circle cx='13.6' cy='13.4' r='1.1' fill='currentColor' stroke='none'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='10.4' cy='10.75' r='1.4' fill='black' stroke='none'/><circle cx='13.6' cy='13.4' r='1.4' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='5.5'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M17.08 14.1L19.85 15.25M14.1 17.08L15.25 19.85M9.9 17.08L8.75 19.85M6.92 14.1L4.15 15.25M6.92 9.9L4.15 8.75M9.9 6.92L8.75 4.15M14.1 6.92L15.25 4.15M17.08 9.9L19.85 8.75'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='12' cy='12' r='5.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='5.5'/><path d='M17.08 14.1L19.85 15.25M14.1 17.08L15.25 19.85M9.9 17.08L8.75 19.85M6.92 14.1L4.15 15.25M6.92 9.9L4.15 8.75M9.9 6.92L8.75 4.15M14.1 6.92L15.25 4.15M17.08 9.9L19.85 8.75'/><circle cx='10.4' cy='10.75' r='1.1' fill='currentColor' stroke='none'/><circle cx='13.6' cy='13.4' r='1.1' fill='currentColor' stroke='none'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
