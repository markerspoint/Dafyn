<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.27 15.39 12 2.88l5.73 12.52M8.24 10.96h7.5'/><rect x='3.13' y='18.26' width='17.72' height='2.87' rx='1.44'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.66 15.16 12 3.5l5.34 11.66M8.5 11.03h6.99' fill='none' stroke-width='3'/><rect x='3.74' y='17.83' width='16.51' height='2.67' rx='1.34'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M6.27 15.39 12 2.88l5.73 12.52M8.24 10.96h7.5' fill='none' stroke-width='3'/><rect x='3.13' y='18.26' width='17.72' height='2.87' rx='1.44'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.27 15.39 12 2.88l5.73 12.52M8.24 10.96h7.5'/><rect x='3.13' y='18.26' width='17.72' height='2.87' rx='1.44'/></g>", "color": "<g fill=\"#93c5fd\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.66 15.16 12 3.5l5.34 11.66M8.5 11.03h6.99' fill='none' stroke-width='3'/><rect x='3.74' y='17.83' width='16.51' height='2.67' rx='1.34'/></g><g fill=\"#3b82f6\" stroke=\"none\"><path d='M5.3 14.5 7 10.8Q7.1 10.6 7.1 10.5Q7.2 10.3 7.3 10.1L10.6 2.9Q10.8 2.6 11 2.4Q11.2 2.2 11.5 2.1Q11.8 2 12.1 2Q12.4 2 12.6 2.1Q13.1 2.4 13.4 2.9L16.7 10.1Q16.8 10.3 16.9 10.5Q16.9 10.6 17 10.7L18.7 14.5Q18.8 14.8 18.8 15.1Q18.8 15.4 18.7 15.7Q18.6 16 18.4 16.2Q18.2 16.4 18 16.5Q17.7 16.6 17.4 16.7Q17.1 16.7 16.8 16.6Q16.5 16.5 16.3 16.3Q16.1 16.1 16 15.8L14.5 12.5H9.5L8 15.8Q7.9 16.1 7.7 16.3Q7.5 16.5 7.2 16.6Q6.9 16.7 6.6 16.7Q6.3 16.6 6 16.5Q5.8 16.4 5.6 16.2Q5.4 16 5.3 15.7Q5.2 15.4 5.2 15.1Q5.2 14.8 5.3 14.5ZM10.9 9.5H13.1L12 7.1Z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
