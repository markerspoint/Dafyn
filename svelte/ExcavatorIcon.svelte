<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3' y='16.25' width='12.5' height='4.25' rx='2.125'/><path d='M4.5 16.25V10.5a2 2 0 0 1 2-2h2.75a2 2 0 0 1 1.9 1.4l.6 2.1h1.75a1.5 1.5 0 0 1 1.5 1.5v2.75z'/><path d='M17 11h3.75v2a3.5 3.5 0 0 1-3.5 3.5H16.5z'/><path d='M12.25 12l3.5-7.25h1L19.5 11'/><rect x='6.5' y='10.75' width='2.5' height='1.75' rx='0.5'/><path d='M6 18.375h6.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='6.5' y='10.75' width='2.5' height='1.75' rx='0.5' fill='black'/><path d='M6 18.375h6.5' stroke-width='1.5'/><path d='M4.5 16.25h10.5' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3' y='16.25' width='12.5' height='4.25' rx='2.125'/><path d='M4.5 16.25V10.5a2 2 0 0 1 2-2h2.75a2 2 0 0 1 1.9 1.4l.6 2.1h1.75a1.5 1.5 0 0 1 1.5 1.5v2.75z'/><path d='M17 11h3.75v2a3.5 3.5 0 0 1-3.5 3.5H16.5z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.25 12l3.5-7.25h1L19.5 11'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\"><rect x='3' y='16.25' width='12.5' height='4.25' rx='2.125'/><path d='M4.5 16.25V10.5a2 2 0 0 1 2-2h2.75a2 2 0 0 1 1.9 1.4l.6 2.1h1.75a1.5 1.5 0 0 1 1.5 1.5v2.75z'/><path d='M17 11h3.75v2a3.5 3.5 0 0 1-3.5 3.5H16.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3' y='16.25' width='12.5' height='4.25' rx='2.125'/><path d='M4.5 16.25V10.5a2 2 0 0 1 2-2h2.75a2 2 0 0 1 1.9 1.4l.6 2.1h1.75a1.5 1.5 0 0 1 1.5 1.5v2.75z'/><path d='M17 11h3.75v2a3.5 3.5 0 0 1-3.5 3.5H16.5z'/><path d='M12.25 12l3.5-7.25h1L19.5 11'/><rect x='6.5' y='10.75' width='2.5' height='1.75' rx='0.5'/><path d='M6 18.375h6.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
