<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.68 4.25v15.5M19.32 4.25v15.5M4.68 10.92h14.64M4.68 18.46h14.64'/><rect x='7.26' y='5.76' width='9.47' height='4.95' rx='1.29'/><rect x='7.26' y='13.29' width='9.47' height='4.95' rx='1.29'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='7.26' y='5.76' width='9.47' height='4.95' rx='1.29'/><rect x='7.26' y='13.29' width='9.47' height='4.95' rx='1.29'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 5.76v1.94M12 13.29v1.94' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='7.26' y='5.76' width='9.47' height='4.95' rx='1.29'/><rect x='7.26' y='13.29' width='9.47' height='4.95' rx='1.29'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.68 4.25v15.5M19.32 4.25v15.5M4.68 10.92h14.64M4.68 18.46h14.64'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='7.26' y='5.76' width='9.47' height='4.95' rx='1.29'/><rect x='7.26' y='13.29' width='9.47' height='4.95' rx='1.29'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.68 4.25v15.5M19.32 4.25v15.5M4.68 10.92h14.64M4.68 18.46h14.64'/><rect x='7.26' y='5.76' width='9.47' height='4.95' rx='1.29'/><rect x='7.26' y='13.29' width='9.47' height='4.95' rx='1.29'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
