<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='8.78' width='17' height='3.22' rx='1.61'/><path d='M7.64 8.78 10.16 4.19M16.36 8.78 13.84 4.19'/><path d='M4.88 12l1.29 5.84a2.53 2.53 0 0 0 2.48 1.98h6.71a2.53 2.53 0 0 0 2.48 -1.98L19.12 12'/><path d='M9.7 14.76v2.3M14.3 14.76v2.3'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.11 12.46h13.78' stroke-width='1.5'/><path d='M9.7 14.76v2.3M14.3 14.76v2.3' stroke-width='1.8'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='8.78' width='17' height='3.22' rx='1.61'/><path d='M4.88 11.54h14.24l-1.29 6.29a2.53 2.53 0 0 1 -2.48 1.98H8.65a2.53 2.53 0 0 1 -2.48 -1.98z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.64 8.78 10.16 4.19M16.36 8.78 13.84 4.19'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.5' y='8.78' width='17' height='3.22' rx='1.61'/><path d='M4.88 11.54h14.24l-1.29 6.29a2.53 2.53 0 0 1 -2.48 1.98H8.65a2.53 2.53 0 0 1 -2.48 -1.98z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='8.78' width='17' height='3.22' rx='1.61'/><path d='M7.64 8.78 10.16 4.19M16.36 8.78 13.84 4.19'/><path d='M4.88 12l1.29 5.84a2.53 2.53 0 0 0 2.48 1.98h6.71a2.53 2.53 0 0 0 2.48 -1.98L19.12 12'/><path d='M9.7 14.76v2.3M14.3 14.76v2.3'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
