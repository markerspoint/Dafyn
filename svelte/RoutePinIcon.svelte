<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M15.81 14.91C15.44 14.91 15.1 14.72 14.88 14.41C12.97 11.76 11.49 9.72 11.49 7.81A4.32 4.32 0 0 1 20.12 7.81C20.12 9.72 18.64 11.76 16.73 14.41C16.51 14.72 16.18 14.91 15.81 14.91z'/><circle cx='15.81' cy='7.81' r='1.49'/><circle cx='6.11' cy='18.26' r='2.24'/><path d='M8.35 18.26h5.22a2.24 2.24 0 0 0 2.24 -2.24'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='15.81' cy='7.81' r='1.49' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M15.81 14.91C15.44 14.91 15.1 14.72 14.88 14.41C12.97 11.76 11.49 9.72 11.49 7.81A4.32 4.32 0 0 1 20.12 7.81C20.12 9.72 18.64 11.76 16.73 14.41C16.51 14.72 16.18 14.91 15.81 14.91z'/><circle cx='6.11' cy='18.26' r='2.24'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.35 18.26h5.22a2.24 2.24 0 0 0 2.24 -2.24'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M15.81 14.91C15.44 14.91 15.1 14.72 14.88 14.41C12.97 11.76 11.49 9.72 11.49 7.81A4.32 4.32 0 0 1 20.12 7.81C20.12 9.72 18.64 11.76 16.73 14.41C16.51 14.72 16.18 14.91 15.81 14.91z'/><circle cx='6.11' cy='18.26' r='2.24'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M15.81 14.91C15.44 14.91 15.1 14.72 14.88 14.41C12.97 11.76 11.49 9.72 11.49 7.81A4.32 4.32 0 0 1 20.12 7.81C20.12 9.72 18.64 11.76 16.73 14.41C16.51 14.72 16.18 14.91 15.81 14.91z'/><circle cx='15.81' cy='7.81' r='1.49'/><circle cx='6.11' cy='18.26' r='2.24'/><path d='M8.35 18.26h5.22a2.24 2.24 0 0 0 2.24 -2.24'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
