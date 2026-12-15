<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.75 2.5v4.75a4.25 4.25 0 0 0 8.5 0V2.5M12 2.5v5.5' transform='translate(-.75 .75) rotate(45 12 12)'/><path d='M12 11.5v10' transform='translate(-.75 .75) rotate(45 12 12)'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.9 .5v6.25' stroke-width='1.5' transform='translate(-.75 .75) rotate(45 12 12)'/><path d='M14.1 .5v6.25' stroke-width='1.5' transform='translate(-.75 .75) rotate(45 12 12)'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.75 2.5v4.75a4.25 4.25 0 0 0 8.5 0V2.5z' transform='translate(-.75 .75) rotate(45 12 12)'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 11.5v10' transform='translate(-.75 .75) rotate(45 12 12)'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M7.75 2.5v4.75a4.25 4.25 0 0 0 8.5 0V2.5z' transform='translate(-.75 .75) rotate(45 12 12)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.75 2.5v4.75a4.25 4.25 0 0 0 8.5 0V2.5M12 2.5v5.5' transform='translate(-.75 .75) rotate(45 12 12)'/><path d='M12 11.5v10' transform='translate(-.75 .75) rotate(45 12 12)'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
