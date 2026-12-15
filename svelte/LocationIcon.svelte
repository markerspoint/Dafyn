<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 16.79C11.57 16.79 11.17 16.58 10.92 16.22C8.69 13.12 6.97 10.76 6.97 8.53A5.03 5.03 0 0 1 17.03 8.53C17.03 10.76 15.31 13.12 13.08 16.22C12.83 16.58 12.43 16.79 12 16.79z'/><circle cx='12' cy='8.53' r='1.84'/><path d='M8.55 16.22C5.92 16.63 4.17 17.41 4.17 18.29c0 1.24 3.5 2.21 7.83 2.21s7.83 -0.97 7.83 -2.21c0 -0.87 -1.75 -1.66 -4.37 -2.07'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='8.53' r='1.84' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 16.79C11.57 16.79 11.17 16.58 10.92 16.22C8.69 13.12 6.97 10.76 6.97 8.53A5.03 5.03 0 0 1 17.03 8.53C17.03 10.76 15.31 13.12 13.08 16.22C12.83 16.58 12.43 16.79 12 16.79z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.55 16.22C5.92 16.63 4.17 17.41 4.17 18.29c0 1.24 3.5 2.21 7.83 2.21s7.83 -0.97 7.83 -2.21c0 -0.87 -1.75 -1.66 -4.37 -2.07'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 16.79C11.57 16.79 11.17 16.58 10.92 16.22C8.69 13.12 6.97 10.76 6.97 8.53A5.03 5.03 0 0 1 17.03 8.53C17.03 10.76 15.31 13.12 13.08 16.22C12.83 16.58 12.43 16.79 12 16.79z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 16.79C11.57 16.79 11.17 16.58 10.92 16.22C8.69 13.12 6.97 10.76 6.97 8.53A5.03 5.03 0 0 1 17.03 8.53C17.03 10.76 15.31 13.12 13.08 16.22C12.83 16.58 12.43 16.79 12 16.79z'/><circle cx='12' cy='8.53' r='1.84'/><path d='M8.55 16.22C5.92 16.63 4.17 17.41 4.17 18.29c0 1.24 3.5 2.21 7.83 2.21s7.83 -0.97 7.83 -2.21c0 -0.87 -1.75 -1.66 -4.37 -2.07'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
