<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6.63' cy='6.63' r='2.95'/><circle cx='17.37' cy='17.37' r='2.95'/><path d='M18.98 5.02l-13.96 13.96'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='7' cy='7' r='2.75'/><circle cx='17' cy='17' r='2.75'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M18.5 5.5l-13 13' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='6.63' cy='6.63' r='2.95'/><circle cx='17.37' cy='17.37' r='2.95'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6.63' cy='6.63' r='2.95'/><circle cx='17.37' cy='17.37' r='2.95'/><path d='M18.98 5.02l-13.96 13.96'/></g>", "color": "<g fill=\"#93c5fd\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='7' cy='7' r='2.75'/><circle cx='17' cy='17' r='2.75'/></g><g fill=\"none\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M18.5 5.5l-13 13' stroke-width='1.5'/></g><g fill=\"#3b82f6\" stroke=\"none\"><path d='M3.2 7Q3.2 6.2 3.5 5.5Q3.8 4.9 4.3 4.3Q4.9 3.8 5.5 3.5Q6.2 3.2 7 3.2Q7.8 3.2 8.5 3.5Q9.1 3.8 9.7 4.3Q10.2 4.9 10.5 5.5Q10.8 6.2 10.8 7Q10.8 7.8 10.5 8.5Q10.2 9.1 9.7 9.7Q9.1 10.2 8.5 10.5Q7.8 10.8 7 10.8Q6.2 10.8 5.5 10.5Q4.9 10.2 4.3 9.7Q3.8 9.1 3.5 8.5Q3.2 7.8 3.2 7ZM19 6 6 19Q5.9 19.1 5.8 19.2Q5.6 19.2 5.5 19.2Q5.4 19.2 5.2 19.2Q5.1 19.1 5 19Q4.9 18.9 4.8 18.8Q4.7 18.6 4.7 18.5Q4.7 18.4 4.8 18.2Q4.9 18.1 5 18L18 5Q18.1 4.9 18.2 4.8Q18.4 4.7 18.5 4.7Q18.6 4.7 18.8 4.8Q18.9 4.9 19 5Q19.1 5.1 19.2 5.2Q19.2 5.4 19.2 5.5Q19.2 5.6 19.2 5.8Q19.1 5.9 19 6Z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
