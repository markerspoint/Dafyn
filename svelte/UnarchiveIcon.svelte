<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3' y='3.75' width='18' height='5' rx='2'/><path d='M4.75 8.75v8.25a3.5 3.5 0 0 0 3.5 3.5h7.5a3.5 3.5 0 0 0 3.5-3.5V8.75'/><path d='M12 17.5v-5.25M9.5 14.5 12 12l2.5 2.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 17.5v-5.25M9.5 14.5 12 12l2.5 2.5' stroke-width='2.2'/><path d='M4 8.75h16' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3' y='3.75' width='18' height='5' rx='2'/><path d='M4.75 8.75v8.25a3.5 3.5 0 0 0 3.5 3.5h7.5a3.5 3.5 0 0 0 3.5-3.5V8.75z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3' y='3.75' width='18' height='5' rx='2'/><path d='M4.75 8.75v8.25a3.5 3.5 0 0 0 3.5 3.5h7.5a3.5 3.5 0 0 0 3.5-3.5V8.75z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3' y='3.75' width='18' height='5' rx='2'/><path d='M4.75 8.75v8.25a3.5 3.5 0 0 0 3.5 3.5h7.5a3.5 3.5 0 0 0 3.5-3.5V8.75'/><path d='M12 17.5v-5.25M9.5 14.5 12 12l2.5 2.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
