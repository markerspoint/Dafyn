<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M18.09 3.26 10.48 16.95'/><rect x='2.88' y='16.95' width='8.62' height='3.8' rx='1.9'/><rect x='15.55' y='16.95' width='5.57' height='3.8' rx='1.77'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='16.61' width='8.03' height='3.54' rx='1.77'/><rect x='15.31' y='16.61' width='5.19' height='3.54' rx='1.65'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M17.67 3.86 10.58 16.61' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='2.88' y='16.95' width='8.62' height='3.8' rx='1.9'/><rect x='15.55' y='16.95' width='5.57' height='3.8' rx='1.77'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M18.09 3.26 10.48 16.95'/><rect x='2.88' y='16.95' width='8.62' height='3.8' rx='1.9'/><rect x='15.55' y='16.95' width='5.57' height='3.8' rx='1.77'/></g>", "color": "<g fill=\"#7dd3fc\" stroke=\"#7dd3fc\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='16.61' width='8.03' height='3.54' rx='1.77'/><rect x='15.31' y='16.61' width='5.19' height='3.54' rx='1.65'/></g><g fill=\"none\" stroke=\"#7dd3fc\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M17.67 3.86 10.58 16.61' stroke-width='1.5'/></g><g fill=\"#0ea5e9\" stroke=\"none\"><path d='M5.3 15.6H9.8Q10 15.6 10.3 15.7L17 3.5Q17.1 3.4 17.2 3.3Q17.3 3.2 17.5 3.1Q17.6 3.1 17.8 3.1Q17.9 3.1 18 3.2Q18.2 3.3 18.3 3.4Q18.4 3.5 18.4 3.7Q18.4 3.8 18.4 3.9Q18.4 4.1 18.3 4.2L11.6 16.3Q11.7 16.4 11.7 16.4Q12.1 16.8 12.3 17.3Q12.5 17.8 12.5 18.4Q12.5 18.9 12.3 19.5Q12.1 20 11.7 20.3Q11.3 20.7 10.8 20.9Q10.3 21.2 9.8 21.2H5.3Q4.7 21.2 4.2 20.9Q3.7 20.7 3.3 20.3Q2.9 20 2.7 19.5Q2.5 18.9 2.5 18.4Q2.5 17.8 2.7 17.3Q2.9 16.8 3.3 16.4Q3.7 16 4.2 15.8Q4.7 15.6 5.3 15.6Z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
