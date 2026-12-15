<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 17.47C11.53 17.47 11.1 17.24 10.83 16.85C8.41 13.49 6.54 10.92 6.54 8.5A5.46 5.46 0 0 1 17.46 8.5C17.46 10.92 15.59 13.49 13.17 16.85C12.9 17.24 12.47 17.47 12 17.47z'/><circle cx='12' cy='8.5' r='2'/><path d='M8.25 16.85C5.4 17.3 3.5 18.15 3.5 19.1c0 1.35 3.8 2.4 8.5 2.4s8.5-1.05 8.5-2.4c0-.95-1.9-1.8-4.75-2.25'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='8.5' r='2' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 17.47C11.53 17.47 11.1 17.24 10.83 16.85C8.41 13.49 6.54 10.92 6.54 8.5A5.46 5.46 0 0 1 17.46 8.5C17.46 10.92 15.59 13.49 13.17 16.85C12.9 17.24 12.47 17.47 12 17.47z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.25 16.85C5.4 17.3 3.5 18.15 3.5 19.1c0 1.35 3.8 2.4 8.5 2.4s8.5-1.05 8.5-2.4c0-.95-1.9-1.8-4.75-2.25'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 17.47C11.53 17.47 11.1 17.24 10.83 16.85C8.41 13.49 6.54 10.92 6.54 8.5A5.46 5.46 0 0 1 17.46 8.5C17.46 10.92 15.59 13.49 13.17 16.85C12.9 17.24 12.47 17.47 12 17.47z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 17.47C11.53 17.47 11.1 17.24 10.83 16.85C8.41 13.49 6.54 10.92 6.54 8.5A5.46 5.46 0 0 1 17.46 8.5C17.46 10.92 15.59 13.49 13.17 16.85C12.9 17.24 12.47 17.47 12 17.47z'/><circle cx='12' cy='8.5' r='2'/><path d='M8.25 16.85C5.4 17.3 3.5 18.15 3.5 19.1c0 1.35 3.8 2.4 8.5 2.4s8.5-1.05 8.5-2.4c0-.95-1.9-1.8-4.75-2.25'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
