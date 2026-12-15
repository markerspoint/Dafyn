<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M16.25 14.63C15.88 14.63 15.54 14.44 15.32 14.13C13.4 11.47 11.91 9.42 11.91 7.5A4.34 4.34 0 0 1 20.59 7.5C20.59 9.42 19.1 11.47 17.18 14.13C16.96 14.44 16.62 14.63 16.25 14.63z'/><circle cx='16.25' cy='7.5' r='1.5'/><circle cx='6.5' cy='18' r='2.25'/><path d='M8.75 18h5.25a2.25 2.25 0 0 0 2.25-2.25'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='16.25' cy='7.5' r='1.5' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M16.25 14.63C15.88 14.63 15.54 14.44 15.32 14.13C13.4 11.47 11.91 9.42 11.91 7.5A4.34 4.34 0 0 1 20.59 7.5C20.59 9.42 19.1 11.47 17.18 14.13C16.96 14.44 16.62 14.63 16.25 14.63z'/><circle cx='6.5' cy='18' r='2.25'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.75 18h5.25a2.25 2.25 0 0 0 2.25-2.25'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M16.25 14.63C15.88 14.63 15.54 14.44 15.32 14.13C13.4 11.47 11.91 9.42 11.91 7.5A4.34 4.34 0 0 1 20.59 7.5C20.59 9.42 19.1 11.47 17.18 14.13C16.96 14.44 16.62 14.63 16.25 14.63z'/><circle cx='6.5' cy='18' r='2.25'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M16.25 14.63C15.88 14.63 15.54 14.44 15.32 14.13C13.4 11.47 11.91 9.42 11.91 7.5A4.34 4.34 0 0 1 20.59 7.5C20.59 9.42 19.1 11.47 17.18 14.13C16.96 14.44 16.62 14.63 16.25 14.63z'/><circle cx='16.25' cy='7.5' r='1.5'/><circle cx='6.5' cy='18' r='2.25'/><path d='M8.75 18h5.25a2.25 2.25 0 0 0 2.25-2.25'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
