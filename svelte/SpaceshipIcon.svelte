<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse cx='12' cy='14' rx='9.5' ry='4'/><path d='M7.5 10.6a4.5 4.5 0 0 1 9 0'/><circle cx='7.5' cy='14.25' r='1' fill='currentColor' stroke='none'/><circle cx='12' cy='15.25' r='1' fill='currentColor' stroke='none'/><circle cx='16.5' cy='14.25' r='1' fill='currentColor' stroke='none'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='7.5' cy='14.25' r='1.15' fill='black' stroke='none'/><circle cx='12' cy='15.25' r='1.15' fill='black' stroke='none'/><circle cx='16.5' cy='14.25' r='1.15' fill='black' stroke='none'/><path d='M7.5 10.6c2.8.75 6.2.75 9 0' stroke-width='1.4'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse cx='12' cy='14' rx='9.5' ry='4'/><path d='M7.5 10.5a4.5 4.5 0 0 1 9 0z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><ellipse cx='12' cy='14' rx='9.5' ry='4'/><path d='M7.5 10.5a4.5 4.5 0 0 1 9 0z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse cx='12' cy='14' rx='9.5' ry='4'/><path d='M7.5 10.6a4.5 4.5 0 0 1 9 0'/><circle cx='7.5' cy='14.25' r='1' fill='currentColor' stroke='none'/><circle cx='12' cy='15.25' r='1' fill='currentColor' stroke='none'/><circle cx='16.5' cy='14.25' r='1' fill='currentColor' stroke='none'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
