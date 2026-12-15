<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.88 7.17h4.03M12.81 7.17h8.32M2.88 16.83h10.73M19.51 16.83h1.61'/><circle cx='9.85' cy='7.17' r='2.95'/><circle cx='16.56' cy='16.83' r='2.95'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='10' cy='7.5' r='2.75'/><circle cx='16.25' cy='16.5' r='2.75'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 7.5h3.75M12.75 7.5h7.75M3.5 16.5h10M19 16.5h1.5' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='9.85' cy='7.17' r='2.95'/><circle cx='16.56' cy='16.83' r='2.95'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.88 7.17h4.03M12.81 7.17h8.32M2.88 16.83h10.73M19.51 16.83h1.61'/><circle cx='9.85' cy='7.17' r='2.95'/><circle cx='16.56' cy='16.83' r='2.95'/></g>", "color": "<g fill=\"#93c5fd\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='10' cy='7.5' r='2.75'/><circle cx='16.25' cy='16.5' r='2.75'/></g><g fill=\"none\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 7.5h3.75M12.75 7.5h7.75M3.5 16.5h10M19 16.5h1.5' stroke-width='1.5'/></g><g fill=\"#3b82f6\" stroke=\"none\"><path d='M3.5 6.8H6.3Q6.4 6.4 6.5 6Q6.8 5.4 7.3 4.8Q7.9 4.3 8.5 4Q9.2 3.8 10 3.8Q10.8 3.8 11.5 4Q12.1 4.3 12.7 4.8Q13.2 5.4 13.5 6Q13.6 6.4 13.7 6.8H20.5Q20.6 6.8 20.8 6.8Q20.9 6.9 21 7Q21.1 7.1 21.2 7.2Q21.2 7.4 21.2 7.5Q21.2 7.6 21.2 7.8Q21.1 7.9 21 8Q20.9 8.1 20.8 8.2Q20.6 8.2 20.5 8.2H13.7Q13.6 8.6 13.5 9Q13.2 9.6 12.7 10.2Q12.1 10.7 11.5 11Q10.8 11.2 10 11.2Q9.2 11.2 8.5 11Q7.9 10.7 7.3 10.2Q6.8 9.6 6.5 9Q6.4 8.6 6.3 8.2H3.5Q3.4 8.2 3.2 8.2Q3.1 8.1 3 8Q2.9 7.9 2.8 7.8Q2.8 7.6 2.8 7.5Q2.8 7.4 2.8 7.2Q2.9 7.1 3 7Q3.1 6.9 3.2 6.8Q3.4 6.8 3.5 6.8Z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
