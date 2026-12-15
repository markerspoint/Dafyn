<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.18 18.83H6.61a2.87 2.87 0 0 1 -2.87 -2.87V6.37a2.87 2.87 0 0 1 2.87 -2.87H12.84a2.87 2.87 0 0 1 2.87 2.87V9.73'/><circle cx='15.71' cy='15.95' r='3.35'/><path d='M18.2 18.44l2.06 2.06'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M7.09 7.81h5.27M7.09 11.16h2.87'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='3.74' y='3.5' width='11.97' height='15.32' rx='2.87'/><circle cx='15.71' cy='15.95' r='3.35'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='15.71' cy='15.95' r='5.03' stroke-width='1.5'/><path d='M7.09 7.81h5.27M7.09 11.16h2.87'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.74' y='3.5' width='11.97' height='15.32' rx='2.87'/><circle cx='15.71' cy='15.95' r='3.35'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M18.2 18.44l2.06 2.06'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.74' y='3.5' width='11.97' height='15.32' rx='2.87'/><circle cx='15.71' cy='15.95' r='3.35'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.18 18.83H6.61a2.87 2.87 0 0 1 -2.87 -2.87V6.37a2.87 2.87 0 0 1 2.87 -2.87H12.84a2.87 2.87 0 0 1 2.87 2.87V9.73'/><path d='M7.09 7.81h5.27M7.09 11.16h2.87'/><circle cx='15.71' cy='15.95' r='3.35'/><path d='M18.2 18.44l2.06 2.06'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
