<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.22 4.92 8.93 3.5h6.14l0.71 1.42'/><rect x='5.15' y='4.92' width='13.69' height='3.54' rx='1.77'/><path d='M6.33 8.46l1.23 10.48a1.89 1.89 0 0 0 1.89 1.56h5.1a1.89 1.89 0 0 0 1.89 -1.56L17.67 8.46'/><path d='M6.81 12h10.39M7.18 15.55h9.63'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M8.22 4.92 8.93 3.5h6.14l0.71 1.42z'/><rect x='5.15' y='4.92' width='13.69' height='3.54' rx='1.77'/><path d='M6.33 8.46h11.33l-1.23 10.48a1.89 1.89 0 0 1 -1.89 1.56H9.45a1.89 1.89 0 0 1 -1.89 -1.56z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.86 8.46h12.28' stroke-width='1.5'/><path d='M6.81 12h10.39M7.18 15.55h9.63' stroke-width='1.7'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.22 4.92 8.93 3.5h6.14l0.71 1.42z'/><rect x='5.15' y='4.92' width='13.69' height='3.54' rx='1.77'/><path d='M6.33 8.46h11.33l-1.23 10.48a1.89 1.89 0 0 1 -1.89 1.56H9.45a1.89 1.89 0 0 1 -1.89 -1.56z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M8.22 4.92 8.93 3.5h6.14l0.71 1.42z'/><rect x='5.15' y='4.92' width='13.69' height='3.54' rx='1.77'/><path d='M6.33 8.46h11.33l-1.23 10.48a1.89 1.89 0 0 1 -1.89 1.56H9.45a1.89 1.89 0 0 1 -1.89 -1.56z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.22 4.92 8.93 3.5h6.14l0.71 1.42'/><rect x='5.15' y='4.92' width='13.69' height='3.54' rx='1.77'/><path d='M6.33 8.46l1.23 10.48a1.89 1.89 0 0 0 1.89 1.56h5.1a1.89 1.89 0 0 0 1.89 -1.56L17.67 8.46'/><path d='M6.81 12h10.39M7.18 15.55h9.63'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
