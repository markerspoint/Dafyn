<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3' y='10.5' width='11' height='5.5' rx='2'/><circle cx='6.25' cy='18.25' r='2.25'/><circle cx='12.25' cy='18.25' r='2.25'/><path d='M5 10.5V6a1.5 1.5 0 0 1 1.5-1.5h4.25l1.75 6'/><path d='M15.5 3.5V19.25h5'/><path d='M14 13h1.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 16h10' stroke-width='1.5'/><circle cx='6.25' cy='18.25' r='0.8' fill='black' stroke='none'/><circle cx='12.25' cy='18.25' r='0.8' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3' y='10.5' width='11' height='5.5' rx='2'/><circle cx='6.25' cy='18.25' r='2.25'/><circle cx='12.25' cy='18.25' r='2.25'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5 10.5V6a1.5 1.5 0 0 1 1.5-1.5h4.25l1.75 6'/><path d='M15.5 3.5V19.25h5'/><path d='M14 13h1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3' y='10.5' width='11' height='5.5' rx='2'/><circle cx='6.25' cy='18.25' r='2.25'/><circle cx='12.25' cy='18.25' r='2.25'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3' y='10.5' width='11' height='5.5' rx='2'/><circle cx='6.25' cy='18.25' r='2.25'/><circle cx='12.25' cy='18.25' r='2.25'/><path d='M5 10.5V6a1.5 1.5 0 0 1 1.5-1.5h4.25l1.75 6'/><path d='M15.5 3.5V19.25h5'/><path d='M14 13h1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
