<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='7.41' y='3.5' width='9.19' height='8.27' rx='2.76'/><rect x='5.57' y='11.77' width='12.86' height='3.22' rx='1.61'/><path d='M12 14.99v3.22M6.95 20.5 12 18.2l5.05 2.3'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='7.41' y='3.5' width='9.19' height='8.27' rx='2.76'/><rect x='5.57' y='11.77' width='12.86' height='3.22' rx='1.61'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.86 11.77h8.27' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='7.41' y='3.5' width='9.19' height='8.27' rx='2.76'/><rect x='5.57' y='11.77' width='12.86' height='3.22' rx='1.61'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 14.99v3.22M6.95 20.5 12 18.2l5.05 2.3'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='7.41' y='3.5' width='9.19' height='8.27' rx='2.76'/><rect x='5.57' y='11.77' width='12.86' height='3.22' rx='1.61'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='7.41' y='3.5' width='9.19' height='8.27' rx='2.76'/><rect x='5.57' y='11.77' width='12.86' height='3.22' rx='1.61'/><path d='M12 14.99v3.22M6.95 20.5 12 18.2l5.05 2.3'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
