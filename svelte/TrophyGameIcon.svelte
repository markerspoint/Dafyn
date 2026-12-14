<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7 3.5h10v5.5a5 5 0 0 1-10 0z'/><rect x='7.5' y='17.25' width='9' height='3.25' rx='1.6'/><path d='M7 5.5H5.25A1.25 1.25 0 0 0 4 6.75c0 2 1.4 3.6 3.4 3.9M17 5.5h1.75A1.25 1.25 0 0 1 20 6.75c0 2-1.4 3.6-3.4 3.9M12 14v3.25'/><path d='M12 5.55L12.71 7.28L14.57 7.42L13.14 8.62L13.59 10.43L12 9.45L10.41 10.43L10.86 8.62L9.43 7.42L11.29 7.28z' fill='currentColor' stroke-width='1'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 5.55L12.71 7.28L14.57 7.42L13.14 8.62L13.59 10.43L12 9.45L10.41 10.43L10.86 8.62L9.43 7.42L11.29 7.28z' fill='black' stroke-width='1.2'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7 3.5h10v5.5a5 5 0 0 1-10 0z'/><rect x='7.5' y='17.25' width='9' height='3.25' rx='1.6'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7 5.5H5.25A1.25 1.25 0 0 0 4 6.75c0 2 1.4 3.6 3.4 3.9M17 5.5h1.75A1.25 1.25 0 0 1 20 6.75c0 2-1.4 3.6-3.4 3.9M12 14v3.25'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><path d='M7 3.5h10v5.5a5 5 0 0 1-10 0z'/><rect x='7.5' y='17.25' width='9' height='3.25' rx='1.6'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7 3.5h10v5.5a5 5 0 0 1-10 0z'/><rect x='7.5' y='17.25' width='9' height='3.25' rx='1.6'/><path d='M7 5.5H5.25A1.25 1.25 0 0 0 4 6.75c0 2 1.4 3.6 3.4 3.9M17 5.5h1.75A1.25 1.25 0 0 1 20 6.75c0 2-1.4 3.6-3.4 3.9M12 14v3.25'/><path d='M12 5.55L12.71 7.28L14.57 7.42L13.14 8.62L13.59 10.43L12 9.45L10.41 10.43L10.86 8.62L9.43 7.42L11.29 7.28z' fill='currentColor' stroke-width='1'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
