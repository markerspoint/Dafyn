<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6.36' cy='12' r='3.49'/><path d='M12.54 6.9h8.32M12.54 12h8.32M12.54 17.1h5.37'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6.75' cy='12' r='3.25'/><path d='M12.5 7.25h7.75M12.5 12h7.75M12.5 16.75h5' fill='none' stroke-width='2.75'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='6.36' cy='12' r='3.49'/><path d='M12.54 6.9h8.32M12.54 12h8.32M12.54 17.1h5.37' fill='none' stroke-width='2.75'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6.36' cy='12' r='3.49'/><path d='M12.54 6.9h8.32M12.54 12h8.32M12.54 17.1h5.37'/></g>", "color": "<g fill=\"#fca5a5\" stroke=\"#fca5a5\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6.75' cy='12' r='3.25'/><path d='M12.5 7.25h7.75M12.5 12h7.75M12.5 16.75h5' fill='none' stroke-width='2.75'/></g><g fill=\"#ef4444\" stroke=\"none\"><path d='M2.5 12Q2.5 11.1 2.8 10.3Q3.2 9.6 3.7 9Q4.3 8.4 5.1 8.1Q5.9 7.8 6.8 7.8Q7.6 7.8 8.4 8.1Q9.2 8.4 9.8 9Q10.3 9.6 10.7 10.3Q11 11.1 11 12Q11 12.9 10.7 13.7Q10.3 14.4 9.8 15Q9.2 15.6 8.4 15.9Q7.6 16.2 6.7 16.2Q5.9 16.2 5.1 15.9Q4.3 15.6 3.7 15Q3.2 14.4 2.8 13.7Q2.5 12.9 2.5 12ZM12.5 5.9H20.2Q20.5 5.9 20.8 6Q21 6.1 21.2 6.3Q21.4 6.5 21.5 6.7Q21.6 7 21.6 7.2Q21.6 7.5 21.5 7.8Q21.4 8 21.2 8.2Q21 8.4 20.8 8.5Q20.5 8.6 20.2 8.6H12.5Q12.2 8.6 12 8.5Q11.7 8.4 11.5 8.2Q11.3 8 11.2 7.8Q11.1 7.5 11.1 7.2Q11.1 7 11.2 6.7Q11.3 6.5 11.5 6.3Q11.7 6.1 12 6Q12.2 5.9 12.5 5.9ZM12.5 10.6H20.2Q20.5 10.6 20.8 10.7Q21 10.8 21.2 11Q21.4 11.2 21.5 11.5Q21.6 11.7 21.6 12Q21.6 12.3 21.5 12.5Q21.4 12.8 21.2 13Q21 13.2 20.8 13.3Q20.5 13.4 20.2 13.4H12.5Q12.2 13.4 12 13.3Q11.7 13.2 11.5 13Q11.3 12.8 11.2 12.5Q11.1 12.3 11.1 12Q11.1 11.7 11.2 11.5Q11.3 11.2 11.5 11Q11.7 10.8 12 10.7Q12.2 10.6 12.5 10.6Z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
