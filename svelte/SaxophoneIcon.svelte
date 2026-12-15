<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.34 6.7V15.08A5.42 5.42 0 0 0 17.18 15.08V10.4L19.89 6.95H12.74L13.73 10.4V15.08A1.97 1.97 0 0 1 9.79 15.08V6.7z'/><path d='M8.06 6.7C8.06 4.24 6.83 3.5 4.12 3.5'/><path d='M8.06 9.66h0.01M8.06 12.61h0.01M8.06 15.57h0.01'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M6.34 6.7V15.08A5.42 5.42 0 0 0 17.18 15.08V10.4L19.89 6.95H12.74L13.73 10.4V15.08A1.97 1.97 0 0 1 9.79 15.08V6.7z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.06 9.66h0.01M8.06 12.61h0.01M8.06 15.57h0.01' stroke-width='2.2'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.34 6.7V15.08A5.42 5.42 0 0 0 17.18 15.08V10.4L19.89 6.95H12.74L13.73 10.4V15.08A1.97 1.97 0 0 1 9.79 15.08V6.7z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.06 6.7C8.06 4.24 6.83 3.5 4.12 3.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M6.34 6.7V15.08A5.42 5.42 0 0 0 17.18 15.08V10.4L19.89 6.95H12.74L13.73 10.4V15.08A1.97 1.97 0 0 1 9.79 15.08V6.7z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.34 6.7V15.08A5.42 5.42 0 0 0 17.18 15.08V10.4L19.89 6.95H12.74L13.73 10.4V15.08A1.97 1.97 0 0 1 9.79 15.08V6.7z'/><path d='M8.06 6.7C8.06 4.24 6.83 3.5 4.12 3.5'/><path d='M8.06 9.66h0.01M8.06 12.61h0.01M8.06 15.57h0.01'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
