<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.76 4.68Q4.79 3.5 5.97 3.5L10.46 3.5Q11.64 3.5 11.64 4.68L11.64 10.59Q11.64 12.95 13.88 13.67L15.85 14.3Q17.54 14.84 18.6 16.25L18.81 16.54Q19.66 17.67 19.66 19.09L19.66 19.56Q19.66 20.5 18.72 20.5L5.26 20.5Q4.32 20.5 4.35 19.56L4.55 12.24z'/><path d='M4.79 6.81h6.85'/><path d='M4.55 17.91h15.11'/><path d='M8.09 17.91v2.6'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.84 6.81h8.5' stroke-width='1.5'/><path d='M3.84 17.91h16.53' stroke-width='1.5'/><path d='M8.09 17.91v2.83' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.76 4.68Q4.79 3.5 5.97 3.5L10.46 3.5Q11.64 3.5 11.64 4.68L11.64 10.59Q11.64 12.95 13.88 13.67L15.85 14.3Q17.54 14.84 18.6 16.25L18.81 16.54Q19.66 17.67 19.66 19.09L19.66 19.56Q19.66 20.5 18.72 20.5L5.26 20.5Q4.32 20.5 4.35 19.56L4.55 12.24z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M4.76 4.68Q4.79 3.5 5.97 3.5L10.46 3.5Q11.64 3.5 11.64 4.68L11.64 10.59Q11.64 12.95 13.88 13.67L15.85 14.3Q17.54 14.84 18.6 16.25L18.81 16.54Q19.66 17.67 19.66 19.09L19.66 19.56Q19.66 20.5 18.72 20.5L5.26 20.5Q4.32 20.5 4.35 19.56L4.55 12.24z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.76 4.68Q4.79 3.5 5.97 3.5L10.46 3.5Q11.64 3.5 11.64 4.68L11.64 10.59Q11.64 12.95 13.88 13.67L15.85 14.3Q17.54 14.84 18.6 16.25L18.81 16.54Q19.66 17.67 19.66 19.09L19.66 19.56Q19.66 20.5 18.72 20.5L5.26 20.5Q4.32 20.5 4.35 19.56L4.55 12.24z'/><path d='M4.79 6.81h6.85'/><path d='M4.55 17.91h15.11'/><path d='M8.09 17.91v2.6'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
