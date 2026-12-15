<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.25 20.27C8.74 20.27 8.27 20.02 7.97 19.59C5.34 15.94 3.3 13.13 3.3 10.5A5.95 5.95 0 0 1 15.2 10.5C15.2 13.13 13.16 15.94 10.53 19.59C10.23 20.02 9.76 20.27 9.25 20.27z'/><path d='M13.4 4.35A4.75 4.75 0 0 1 21 8.25c0 2.35-1.6 4.75-3.65 7.4-.4.5-1.1.55-1.5.1'/><circle cx='9.25' cy='10.5' r='2'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='9.25' cy='10.5' r='2' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.25 20.27C8.74 20.27 8.27 20.02 7.97 19.59C5.34 15.94 3.3 13.13 3.3 10.5A5.95 5.95 0 0 1 15.2 10.5C15.2 13.13 13.16 15.94 10.53 19.59C10.23 20.02 9.76 20.27 9.25 20.27z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.4 4.35A4.75 4.75 0 0 1 21 8.25c0 2.35-1.6 4.75-3.65 7.4-.4.5-1.1.55-1.5.1'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M9.25 20.27C8.74 20.27 8.27 20.02 7.97 19.59C5.34 15.94 3.3 13.13 3.3 10.5A5.95 5.95 0 0 1 15.2 10.5C15.2 13.13 13.16 15.94 10.53 19.59C10.23 20.02 9.76 20.27 9.25 20.27z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.25 20.27C8.74 20.27 8.27 20.02 7.97 19.59C5.34 15.94 3.3 13.13 3.3 10.5A5.95 5.95 0 0 1 15.2 10.5C15.2 13.13 13.16 15.94 10.53 19.59C10.23 20.02 9.76 20.27 9.25 20.27z'/><path d='M13.4 4.35A4.75 4.75 0 0 1 21 8.25c0 2.35-1.6 4.75-3.65 7.4-.4.5-1.1.55-1.5.1'/><circle cx='9.25' cy='10.5' r='2'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
