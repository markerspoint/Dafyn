<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.29' y='2.88' width='5.1' height='14.22' rx='2.15'/><rect x='13.61' y='8.24' width='5.1' height='8.86' rx='2.15'/><path d='M2.88 21.12h18.25'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.75' y='3.5' width='4.75' height='13.25' rx='2'/><rect x='13.5' y='8.5' width='4.75' height='8.25' rx='2'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 20.5h17' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='5.29' y='2.88' width='5.1' height='14.22' rx='2.15'/><rect x='13.61' y='8.24' width='5.1' height='8.86' rx='2.15'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.29' y='2.88' width='5.1' height='14.22' rx='2.15'/><rect x='13.61' y='8.24' width='5.1' height='8.86' rx='2.15'/><path d='M2.88 21.12h18.25'/></g>", "color": "<g fill=\"#7dd3fc\" stroke=\"#7dd3fc\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.75' y='3.5' width='4.75' height='13.25' rx='2'/><rect x='13.5' y='8.5' width='4.75' height='8.25' rx='2'/></g><g fill=\"none\" stroke=\"#7dd3fc\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 20.5h17' stroke-width='1.5'/></g><g fill=\"#0ea5e9\" stroke=\"none\"><path d='M7.8 2.5H8.5Q9.1 2.5 9.7 2.7Q10.2 3 10.6 3.4Q11 3.8 11.3 4.3Q11.5 4.9 11.5 5.5V14.8Q11.5 15.4 11.3 15.9Q11 16.5 10.6 16.9Q10.2 17.3 9.7 17.5Q9.1 17.8 8.5 17.8H7.8Q7.1 17.8 6.6 17.5Q6 17.3 5.6 16.9Q5.2 16.5 5 15.9Q4.8 15.4 4.8 14.8V5.5Q4.8 4.9 5 4.3Q5.2 3.8 5.6 3.4Q6 3 6.6 2.7Q7.1 2.5 7.8 2.5Z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
