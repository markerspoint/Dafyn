<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.88' y='4.9' width='18.25' height='3.55' rx='1.77'/><rect x='3.88' y='12' width='16.22' height='3.04' rx='1.52'/><path d='M8.45 8.45 5.91 19.1M15.55 8.45l2.53 10.65'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='5.39' width='17' height='3.31' rx='1.65'/><rect x='4.44' y='12' width='15.11' height='2.83' rx='1.42'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.69 8.69 6.33 18.61M15.31 8.69l2.36 9.92' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='2.88' y='4.9' width='18.25' height='3.55' rx='1.77'/><rect x='3.88' y='12' width='16.22' height='3.04' rx='1.52'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.88' y='4.9' width='18.25' height='3.55' rx='1.77'/><rect x='3.88' y='12' width='16.22' height='3.04' rx='1.52'/><path d='M8.45 8.45 5.91 19.1M15.55 8.45l2.53 10.65'/></g>", "color": "<g fill=\"#fca5a5\" stroke=\"#fca5a5\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='5.39' width='17' height='3.31' rx='1.65'/><rect x='4.44' y='12' width='15.11' height='2.83' rx='1.42'/></g><g fill=\"none\" stroke=\"#fca5a5\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.69 8.69 6.33 18.61M15.31 8.69l2.36 9.92' stroke-width='1.5'/></g><g fill=\"#ef4444\" stroke=\"none\"><path d='M5.2 4.4H18.9Q19.4 4.4 19.9 4.6Q20.4 4.8 20.7 5.2Q21.1 5.5 21.3 6Q21.5 6.5 21.5 7V7Q21.5 7.6 21.3 8.1Q21.1 8.6 20.7 8.9Q20.4 9.3 19.9 9.5Q19.4 9.7 18.9 9.7H5.2Q4.6 9.7 4.1 9.5Q3.6 9.3 3.3 8.9Q2.9 8.6 2.7 8.1Q2.5 7.6 2.5 7.1L2.5 7Q2.5 6.5 2.7 6Q2.9 5.5 3.3 5.2Q3.6 4.8 4.1 4.6Q4.6 4.4 5.2 4.4Z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
