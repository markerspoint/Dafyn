<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 4.75c-1.25 1.75-5.25 3-5.25 7.75h10.5c0-4.75-4-6-5.25-7.75z'/><path d='M6.75 20.5v-8h10.5v8'/><rect x='2.75' y='9.5' width='2.5' height='11' rx='1.25'/><rect x='18.75' y='9.5' width='2.5' height='11' rx='1.25'/><path d='M10.25 20.5v-3a1.75 1.75 0 0 1 3.5 0v3'/><path d='M12 4.75V2.5M2.5 20.5h19'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.25 20.5v-3a1.75 1.75 0 0 1 3.5 0v3z' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 4.75c-1.25 1.75-5.25 3-5.25 7.75h10.5c0-4.75-4-6-5.25-7.75z'/><rect x='6.25' y='12.5' width='11.5' height='8' rx='1.5'/><rect x='2.75' y='9.5' width='2.5' height='11' rx='1.25'/><rect x='18.75' y='9.5' width='2.5' height='11' rx='1.25'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 4.75V2.5M2.5 20.5h19'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 4.75c-1.25 1.75-5.25 3-5.25 7.75h10.5c0-4.75-4-6-5.25-7.75z'/><rect x='6.25' y='12.5' width='11.5' height='8' rx='1.5'/><rect x='2.75' y='9.5' width='2.5' height='11' rx='1.25'/><rect x='18.75' y='9.5' width='2.5' height='11' rx='1.25'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 4.75c-1.25 1.75-5.25 3-5.25 7.75h10.5c0-4.75-4-6-5.25-7.75z'/><path d='M6.75 20.5v-8h10.5v8'/><rect x='2.75' y='9.5' width='2.5' height='11' rx='1.25'/><rect x='18.75' y='9.5' width='2.5' height='11' rx='1.25'/><path d='M10.25 20.5v-3a1.75 1.75 0 0 1 3.5 0v3'/><path d='M12 4.75V2.5M2.5 20.5h19'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
