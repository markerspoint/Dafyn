<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 15.42C11.63 15.42 11.29 15.23 11.07 14.92C9.15 12.26 7.66 10.21 7.66 8.29A4.34 4.34 0 0 1 16.34 8.29C16.34 10.21 14.85 12.26 12.93 14.92C12.71 15.23 12.37 15.42 12 15.42z'/><circle cx='12' cy='8.29' r='1.25'/><path d='M5.75 4.79a9 9 0 0 0 0 9.5M18.25 4.79a9 9 0 0 1 0 9.5'/><path d='M7.5 18.79c1.2 0.8 2.75 1.25 4.5 1.25s3.3 -0.45 4.5 -1.25'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='8.29' r='1.25' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 15.42C11.63 15.42 11.29 15.23 11.07 14.92C9.15 12.26 7.66 10.21 7.66 8.29A4.34 4.34 0 0 1 16.34 8.29C16.34 10.21 14.85 12.26 12.93 14.92C12.71 15.23 12.37 15.42 12 15.42z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.75 4.79a9 9 0 0 0 0 9.5M18.25 4.79a9 9 0 0 1 0 9.5'/><path d='M7.5 18.79c1.2 0.8 2.75 1.25 4.5 1.25s3.3 -0.45 4.5 -1.25'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 15.42C11.63 15.42 11.29 15.23 11.07 14.92C9.15 12.26 7.66 10.21 7.66 8.29A4.34 4.34 0 0 1 16.34 8.29C16.34 10.21 14.85 12.26 12.93 14.92C12.71 15.23 12.37 15.42 12 15.42z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 15.42C11.63 15.42 11.29 15.23 11.07 14.92C9.15 12.26 7.66 10.21 7.66 8.29A4.34 4.34 0 0 1 16.34 8.29C16.34 10.21 14.85 12.26 12.93 14.92C12.71 15.23 12.37 15.42 12 15.42z'/><circle cx='12' cy='8.29' r='1.25'/><path d='M5.75 4.79a9 9 0 0 0 0 9.5M18.25 4.79a9 9 0 0 1 0 9.5'/><path d='M7.5 18.79c1.2 0.8 2.75 1.25 4.5 1.25s3.3 -0.45 4.5 -1.25'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
