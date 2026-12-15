<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5 13.61 7.18 16.14 6.03 15.68 9.7 19.81 9.01 18.43 12 20.27 13.15 16.14 15.68 16.59 17.28 12 16.36 7.41 17.28 7.86 15.68 3.73 13.15 5.57 12 4.19 9.01 8.32 9.7 7.86 6.03 10.39 7.18Z'/><path d='M12 20.5V11.08'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M12 3.5 13.61 7.18 16.14 6.03 15.68 9.7 19.81 9.01 18.43 12 20.27 13.15 16.14 15.68 16.59 17.28 12 16.36 7.41 17.28 7.86 15.68 3.73 13.15 5.57 12 4.19 9.01 8.32 9.7 7.86 6.03 10.39 7.18Z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 15.68V11.08' stroke-width='1.8'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5 13.61 7.18 16.14 6.03 15.68 9.7 19.81 9.01 18.43 12 20.27 13.15 16.14 15.68 16.59 17.28 12 16.36 7.41 17.28 7.86 15.68 3.73 13.15 5.57 12 4.19 9.01 8.32 9.7 7.86 6.03 10.39 7.18Z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 16.36v4.14'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 3.5 13.61 7.18 16.14 6.03 15.68 9.7 19.81 9.01 18.43 12 20.27 13.15 16.14 15.68 16.59 17.28 12 16.36 7.41 17.28 7.86 15.68 3.73 13.15 5.57 12 4.19 9.01 8.32 9.7 7.86 6.03 10.39 7.18Z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5 13.61 7.18 16.14 6.03 15.68 9.7 19.81 9.01 18.43 12 20.27 13.15 16.14 15.68 16.59 17.28 12 16.36 7.41 17.28 7.86 15.68 3.73 13.15 5.57 12 4.19 9.01 8.32 9.7 7.86 6.03 10.39 7.18Z'/><path d='M12 20.5V11.08'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
