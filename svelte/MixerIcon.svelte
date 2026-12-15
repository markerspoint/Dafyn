<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.5' y='3.5' width='19' height='17' rx='3.5'/><path d='M7 7.5v3.5M7 15v1.5M12 11v5.5M12 7.5v-.01M17 7.5v5M17 16.5v.01'/><rect x='6' y='12.5' width='2' height='1' rx='.5' fill='currentColor'/><rect x='11' y='8' width='2' height='1' rx='.5' fill='currentColor'/><rect x='16' y='14.5' width='2' height='1' rx='.5' fill='currentColor'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7 7.5v9M12 7.5v9M17 7.5v9' stroke-width='1.5'/><rect x='6' y='12.5' width='2' height='1' rx='.5' fill='black'/><rect x='11' y='8' width='2' height='1' rx='.5' fill='black'/><rect x='16' y='14.5' width='2' height='1' rx='.5' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.5' y='3.5' width='19' height='17' rx='3.5'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='2.5' y='3.5' width='19' height='17' rx='3.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.5' y='3.5' width='19' height='17' rx='3.5'/><path d='M7 7.5v3.5M7 15v1.5M12 11v5.5M12 7.5v-.01M17 7.5v5M17 16.5v.01'/><rect x='6' y='12.5' width='2' height='1' rx='.5' fill='currentColor'/><rect x='11' y='8' width='2' height='1' rx='.5' fill='currentColor'/><rect x='16' y='14.5' width='2' height='1' rx='.5' fill='currentColor'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
