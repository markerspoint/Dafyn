<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.29' y='6.9' width='5.1' height='14.22' rx='2.15'/><rect x='13.61' y='6.9' width='5.1' height='8.86' rx='2.15'/><path d='M2.88 2.88h18.25'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.75' y='7.25' width='4.75' height='13.25' rx='2'/><rect x='13.5' y='7.25' width='4.75' height='8.25' rx='2'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 3.5h17' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='5.29' y='6.9' width='5.1' height='14.22' rx='2.15'/><rect x='13.61' y='6.9' width='5.1' height='8.86' rx='2.15'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.29' y='6.9' width='5.1' height='14.22' rx='2.15'/><rect x='13.61' y='6.9' width='5.1' height='8.86' rx='2.15'/><path d='M2.88 2.88h18.25'/></g>", "color": "<g fill=\"#c4b5fd\" stroke=\"#c4b5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.75' y='7.25' width='4.75' height='13.25' rx='2'/><rect x='13.5' y='7.25' width='4.75' height='8.25' rx='2'/></g><g fill=\"none\" stroke=\"#c4b5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 3.5h17' stroke-width='1.5'/></g><g fill=\"#8b5cf6\" stroke=\"none\"><path d='M15.5 6.2H16.2Q16.9 6.2 17.4 6.5Q18 6.7 18.4 7.1Q18.8 7.5 19 8.1Q19.2 8.6 19.2 9.2V13.5Q19.2 14.1 19 14.7Q18.8 15.2 18.4 15.6Q18 16 17.4 16.3Q16.9 16.5 16.2 16.5H15.5Q14.9 16.5 14.3 16.3Q13.8 16 13.4 15.6Q13 15.2 12.7 14.7Q12.5 14.1 12.5 13.5V9.2Q12.5 8.6 12.7 8.1Q13 7.5 13.4 7.1Q13.8 6.7 14.3 6.5Q14.9 6.2 15.5 6.2Z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
