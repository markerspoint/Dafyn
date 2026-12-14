<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.00 18.00A1.72 1.72 0 0 1 3.54 14.92A1.72 1.72 0 0 1 5.11 12.21A1.72 1.72 0 0 1 7.50 10.21A1.72 1.72 0 0 1 10.44 9.14A1.72 1.72 0 0 1 13.56 9.14A1.72 1.72 0 0 1 16.50 10.21A1.72 1.72 0 0 1 18.89 12.21A1.72 1.72 0 0 1 20.46 14.92A1.72 1.72 0 0 1 21.00 18.00a1.25 1.25 0 0 1-1.25 1.25H4.25A1.25 1.25 0 0 1 3 18z'/><path d='M5 18.5a7 7 0 0 1 14 0'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5 18.5a7 7 0 0 1 14 0' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.00 18.00A1.72 1.72 0 0 1 3.54 14.92A1.72 1.72 0 0 1 5.11 12.21A1.72 1.72 0 0 1 7.50 10.21A1.72 1.72 0 0 1 10.44 9.14A1.72 1.72 0 0 1 13.56 9.14A1.72 1.72 0 0 1 16.50 10.21A1.72 1.72 0 0 1 18.89 12.21A1.72 1.72 0 0 1 20.46 14.92A1.72 1.72 0 0 1 21.00 18.00a1.25 1.25 0 0 1-1.25 1.25H4.25A1.25 1.25 0 0 1 3 18z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><path d='M3.00 18.00A1.72 1.72 0 0 1 3.54 14.92A1.72 1.72 0 0 1 5.11 12.21A1.72 1.72 0 0 1 7.50 10.21A1.72 1.72 0 0 1 10.44 9.14A1.72 1.72 0 0 1 13.56 9.14A1.72 1.72 0 0 1 16.50 10.21A1.72 1.72 0 0 1 18.89 12.21A1.72 1.72 0 0 1 20.46 14.92A1.72 1.72 0 0 1 21.00 18.00a1.25 1.25 0 0 1-1.25 1.25H4.25A1.25 1.25 0 0 1 3 18z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.00 18.00A1.72 1.72 0 0 1 3.54 14.92A1.72 1.72 0 0 1 5.11 12.21A1.72 1.72 0 0 1 7.50 10.21A1.72 1.72 0 0 1 10.44 9.14A1.72 1.72 0 0 1 13.56 9.14A1.72 1.72 0 0 1 16.50 10.21A1.72 1.72 0 0 1 18.89 12.21A1.72 1.72 0 0 1 20.46 14.92A1.72 1.72 0 0 1 21.00 18.00a1.25 1.25 0 0 1-1.25 1.25H4.25A1.25 1.25 0 0 1 3 18z'/><path d='M5 18.5a7 7 0 0 1 14 0'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
