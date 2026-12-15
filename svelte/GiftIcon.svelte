<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3' y='7' width='18' height='4.25' rx='1.75'/><path d='M4.25 11.25v6.75a2.5 2.5 0 0 0 2.5 2.5h10.5a2.5 2.5 0 0 0 2.5-2.5v-6.75'/><path d='M12 7v13.5'/><path d='M12 7C10.5 3.75 7.25 3.25 7.25 5.25 7.25 6.5 8.75 7 12 7zM12 7c1.5-3.25 4.75-3.75 4.75-1.75 0 1.25-1.5 1.75-4.75 1.75z'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 7.5v13' stroke-width='1.8'/><path d='M4.5 11.75h15' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3' y='7' width='18' height='4.25' rx='1.75'/><rect x='4.25' y='11.25' width='15.5' height='9.25' rx='2.5'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 7C10.5 3.75 7.25 3.25 7.25 5.25 7.25 6.5 8.75 7 12 7zM12 7c1.5-3.25 4.75-3.75 4.75-1.75 0 1.25-1.5 1.75-4.75 1.75z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3' y='7' width='18' height='4.25' rx='1.75'/><rect x='4.25' y='11.25' width='15.5' height='9.25' rx='2.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3' y='7' width='18' height='4.25' rx='1.75'/><path d='M4.25 11.25v6.75a2.5 2.5 0 0 0 2.5 2.5h10.5a2.5 2.5 0 0 0 2.5-2.5v-6.75'/><path d='M12 7v13.5'/><path d='M12 7C10.5 3.75 7.25 3.25 7.25 5.25 7.25 6.5 8.75 7 12 7zM12 7c1.5-3.25 4.75-3.75 4.75-1.75 0 1.25-1.5 1.75-4.75 1.75z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
