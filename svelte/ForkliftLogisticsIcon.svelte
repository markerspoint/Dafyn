<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.5' y='10' width='10' height='6.5' rx='2'/><path d='M4.5 10V6a1.5 1.5 0 0 1 1.5-1.5h3.25L11 10'/><path d='M14.5 3.5v16h6M12.5 13.5h2'/><rect x='16.25' y='11.5' width='4.75' height='5.75' rx='1.25'/><circle cx='5.25' cy='18.75' r='1.5'/><circle cx='10.75' cy='18.75' r='1.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M18.62 11.5v2.25' stroke-width='1.6'/><circle cx='5.25' cy='18.75' r='1.5' stroke-width='4' fill='black'/><circle cx='10.75' cy='18.75' r='1.5' stroke-width='4' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.5' y='10' width='10' height='6.5' rx='2'/><rect x='16.25' y='11.5' width='4.75' height='5.75' rx='1.25'/></g></g><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='5.25' cy='18.75' r='1.5'/><circle cx='10.75' cy='18.75' r='1.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.5 10V6a1.5 1.5 0 0 1 1.5-1.5h3.25L11 10'/><path d='M14.5 3.5v16h6M12.5 13.5h2'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='2.5' y='10' width='10' height='6.5' rx='2'/><rect x='16.25' y='11.5' width='4.75' height='5.75' rx='1.25'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.5' y='10' width='10' height='6.5' rx='2'/><path d='M4.5 10V6a1.5 1.5 0 0 1 1.5-1.5h3.25L11 10'/><path d='M14.5 3.5v16h6M12.5 13.5h2'/><rect x='16.25' y='11.5' width='4.75' height='5.75' rx='1.25'/><circle cx='5.25' cy='18.75' r='1.5'/><circle cx='10.75' cy='18.75' r='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
