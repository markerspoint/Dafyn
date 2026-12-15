<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.41 4.49l8.59 10.2M12 4.49l-8.59 10.2'/><path d='M16.03 14.15a2.25 2.25 0 0 1 4.51 0.05c0 0.81 -0.43 1.4 -1.02 1.99L16.03 19.51h4.56'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4 5l8 9.5M12 5l-8 9.5' fill='none' stroke-width='3'/><path d='M15.75 14a2.1 2.1 0 0 1 4.2 0.05c0 0.75 -0.4 1.3 -0.95 1.85L15.75 19h4.25' fill='none' stroke-width='3'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.41 4.49l8.59 10.2M12 4.49l-8.59 10.2' fill='none' stroke-width='3'/><path d='M16.03 14.15a2.25 2.25 0 0 1 4.51 0.05c0 0.81 -0.43 1.4 -1.02 1.99L16.03 19.51h4.56' fill='none' stroke-width='3'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.41 4.49l8.59 10.2M12 4.49l-8.59 10.2'/><path d='M16.03 14.15a2.25 2.25 0 0 1 4.51 0.05c0 0.81 -0.43 1.4 -1.02 1.99L16.03 19.51h4.56'/></g>", "color": "<g fill=\"#fdba74\" stroke=\"#fdba74\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4 5l8 9.5M12 5l-8 9.5' fill='none' stroke-width='3'/><path d='M15.75 14a2.1 2.1 0 0 1 4.2 0.05c0 0.75 -0.4 1.3 -0.95 1.85L15.75 19h4.25' fill='none' stroke-width='3'/></g><g fill=\"#f97316\" stroke=\"none\"><path d='M5.1 4 8 7.4 10.9 4Q11 3.8 11.3 3.7Q11.6 3.5 11.9 3.5Q12.2 3.5 12.5 3.6Q12.7 3.7 13 3.9Q13.2 4 13.3 4.3Q13.5 4.6 13.5 4.9Q13.5 5.2 13.4 5.5Q13.3 5.7 13.1 6L10 9.8L13.1 13.5Q13.3 13.8 13.4 14Q13.5 14.3 13.5 14.6Q13.5 14.9 13.3 15.2Q13.2 15.5 13 15.6Q12.7 15.8 12.5 15.9Q12.2 16 11.9 16Q11.6 16 11.3 15.8Q11 15.7 10.9 15.5L8 12.1L5.1 15.5Q5 15.7 4.7 15.8Q4.4 16 4.1 16Q3.8 16 3.5 15.9Q3.3 15.8 3 15.6Q2.8 15.5 2.7 15.2Q2.5 14.9 2.5 14.6Q2.5 14.3 2.6 14Q2.7 13.8 2.9 13.5L6 9.8L2.9 6Q2.7 5.7 2.6 5.5Q2.5 5.2 2.5 4.9Q2.5 4.6 2.7 4.3Q2.8 4 3 3.9Q3.3 3.7 3.5 3.6Q3.8 3.5 4.1 3.5Q4.4 3.5 4.7 3.7Q5 3.8 5.1 4Z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
