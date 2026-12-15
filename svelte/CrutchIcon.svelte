<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.84' y='2.88' width='12.33' height='3.21' rx='1.58'/><rect x='10.52' y='17.91' width='2.96' height='3.21' rx='1.23'/><path d='M8.54 6.09 10.62 15.21h2.76L15.46 6.09'/><path d='M12 15.21V17.91M9.53 10.52h4.93'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='6.26' y='3.5' width='11.49' height='2.99' rx='1.47'/><rect x='10.62' y='17.51' width='2.76' height='2.99' rx='1.15'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.78 6.49 10.71 14.99h2.57L15.22 6.49' stroke-width='1.5'/><path d='M12 14.99V17.51M9.7 10.62h4.59' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='5.84' y='2.88' width='12.33' height='3.21' rx='1.58'/><rect x='10.52' y='17.91' width='2.96' height='3.21' rx='1.23'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.84' y='2.88' width='12.33' height='3.21' rx='1.58'/><rect x='10.52' y='17.91' width='2.96' height='3.21' rx='1.23'/><path d='M8.54 6.09 10.62 15.21h2.76L15.46 6.09'/><path d='M12 15.21V17.91M9.53 10.52h4.93'/></g>", "color": "<g fill=\"#f97316\" stroke=\"#f97316\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='6.26' y='3.5' width='11.49' height='2.99' rx='1.47'/><rect x='10.62' y='17.51' width='2.76' height='2.99' rx='1.15'/></g><g fill=\"none\" stroke=\"#f97316\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.78 6.49 10.71 14.99h2.57L15.22 6.49' stroke-width='1.5'/><path d='M12 14.99V17.51M9.7 10.62h4.59' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
