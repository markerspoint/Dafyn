<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3' y='3.5' width='18' height='17' rx='4'/><path d='M7.5 3.5c0 4.5-1.25 7.5-4.5 9M16.5 3.5c0 4.5 1.25 7.5 4.5 9M3 16.5h18M12 12.5v4'/><circle cx='12' cy='10' r='1.25' fill='currentColor'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.5 3.5c0 4.5-1.25 7.5-4.5 9M16.5 3.5c0 4.5 1.25 7.5 4.5 9M2 16.5h20' stroke-width='1.6'/><path d='M12 12.5v4'/><circle cx='12' cy='10' r='1.25' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3' y='3.5' width='18' height='17' rx='4'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><rect x='3' y='3.5' width='18' height='17' rx='4'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3' y='3.5' width='18' height='17' rx='4'/><path d='M7.5 3.5c0 4.5-1.25 7.5-4.5 9M16.5 3.5c0 4.5 1.25 7.5 4.5 9M3 16.5h18M12 12.5v4'/><circle cx='12' cy='10' r='1.25' fill='currentColor'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
