<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7 3.25v4.75a4.25 4.25 0 0 0 8.5 0V3.25M11.25 3.25v5.5' transform='translate(-0.75 0.75) rotate(45 11.25 12.75)'/><path d='M11.25 12.25v10' transform='translate(-0.75 0.75) rotate(45 11.25 12.75)'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M7 3.25v4.75a4.25 4.25 0 0 0 8.5 0V3.25z' transform='translate(-0.75 0.75) rotate(45 11.25 12.75)'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.15 1.25v6.25' stroke-width='1.5' transform='translate(-0.75 0.75) rotate(45 11.25 12.75)'/><path d='M13.35 1.25v6.25' stroke-width='1.5' transform='translate(-0.75 0.75) rotate(45 11.25 12.75)'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7 3.25v4.75a4.25 4.25 0 0 0 8.5 0V3.25z' transform='translate(-0.75 0.75) rotate(45 11.25 12.75)'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.25 12.25v10' transform='translate(-0.75 0.75) rotate(45 11.25 12.75)'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M7 3.25v4.75a4.25 4.25 0 0 0 8.5 0V3.25z' transform='translate(-0.75 0.75) rotate(45 11.25 12.75)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7 3.25v4.75a4.25 4.25 0 0 0 8.5 0V3.25M11.25 3.25v5.5' transform='translate(-0.75 0.75) rotate(45 11.25 12.75)'/><path d='M11.25 12.25v10' transform='translate(-0.75 0.75) rotate(45 11.25 12.75)'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
