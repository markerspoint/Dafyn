<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.46 4.88H8.2a3.72 3.72 0 0 0 -3.72 3.72v7.43a3.72 3.72 0 0 0 3.72 3.72h6.97a3.72 3.72 0 0 0 3.72 -3.72V12.78'/><path transform='rotate(45 14.71 9.06)' d='M12.85 4.88a1.86 1.86 0 0 1 3.72 0v7.43l-1.86 3.25-1.86 -3.25z'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path transform='rotate(45 14.71 9.06)' d='M12.85 4.88a1.86 1.86 0 0 1 3.72 0v7.43l-1.86 3.25-1.86 -3.25z' stroke-width='5' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.49' y='4.88' width='14.4' height='14.87' rx='3.72'/><path transform='rotate(45 14.71 9.06)' d='M12.85 4.88a1.86 1.86 0 0 1 3.72 0v7.43l-1.86 3.25-1.86 -3.25z'/></g></g><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path transform='rotate(45 14.71 9.06)' d='M12.85 4.88a1.86 1.86 0 0 1 3.72 0v7.43l-1.86 3.25-1.86 -3.25z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='4.49' y='4.88' width='14.4' height='14.87' rx='3.72'/><path transform='rotate(45 14.71 9.06)' d='M12.85 4.88a1.86 1.86 0 0 1 3.72 0v7.43l-1.86 3.25-1.86 -3.25z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.46 4.88H8.2a3.72 3.72 0 0 0 -3.72 3.72v7.43a3.72 3.72 0 0 0 3.72 3.72h6.97a3.72 3.72 0 0 0 3.72 -3.72V12.78'/><path transform='rotate(45 14.71 9.06)' d='M12.85 4.88a1.86 1.86 0 0 1 3.72 0v7.43l-1.86 3.25-1.86 -3.25z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
