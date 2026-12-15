<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.71' y='4.25' width='14.59' height='15.5' rx='3.19'/><path d='M4.71 8.81h14.59'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><rect x='7.9' y='11.54' width='8.21' height='5.01' rx='1.37'/><circle cx='8.58' cy='6.53' r='0.82' style='fill:var(--dafyn-secondary,currentColor)' stroke='none'/><circle cx='12' cy='6.53' r='0.82' style='fill:var(--dafyn-secondary,currentColor)' stroke='none'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='4.71' y='4.25' width='14.59' height='15.5' rx='3.19'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.71 8.81h14.59'/><rect x='7.9' y='11.54' width='8.21' height='5.01' rx='1.37' fill='black'/><circle cx='8.58' cy='6.53' r='1' fill='black' stroke='none'/><circle cx='12' cy='6.53' r='1' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.71' y='4.25' width='14.59' height='15.5' rx='3.19'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='4.71' y='4.25' width='14.59' height='15.5' rx='3.19'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.71' y='4.25' width='14.59' height='15.5' rx='3.19'/><path d='M4.71 8.81h14.59'/><rect x='7.9' y='11.54' width='8.21' height='5.01' rx='1.37'/><circle cx='8.58' cy='6.53' r='0.82' fill='currentColor' stroke='none'/><circle cx='12' cy='6.53' r='0.82' fill='currentColor' stroke='none'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
