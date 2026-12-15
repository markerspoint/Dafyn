<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.88' y='3.28' width='18.25' height='8.59' rx='3.22'/><circle cx='6.36' cy='17.78' r='2.95'/><path d='M12.27 15.9h7.78M12.27 19.65h4.83'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='3.88' width='17' height='8' rx='3'/><circle cx='6.75' cy='17.38' r='2.75'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.25 15.63h7.25M12.25 19.13h4.5' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='2.88' y='3.28' width='18.25' height='8.59' rx='3.22'/><circle cx='6.36' cy='17.78' r='2.95'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.88' y='3.28' width='18.25' height='8.59' rx='3.22'/><circle cx='6.36' cy='17.78' r='2.95'/><path d='M12.27 15.9h7.78M12.27 19.65h4.83'/></g>", "color": "<g fill=\"#7dd3fc\" stroke=\"#7dd3fc\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='3.88' width='17' height='8' rx='3'/><circle cx='6.75' cy='17.38' r='2.75'/></g><g fill=\"none\" stroke=\"#7dd3fc\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.25 15.63h7.25M12.25 19.13h4.5' stroke-width='1.5'/></g><g fill=\"#0ea5e9\" stroke=\"none\"><path d='M6.5 2.9H17.5Q18.3 2.9 19.1 3.2Q19.8 3.5 20.3 4.1Q20.9 4.6 21.2 5.3Q21.5 6.1 21.5 6.9V8.9Q21.5 9.7 21.2 10.4Q20.9 11.2 20.3 11.7Q19.8 12.3 19.1 12.6Q18.3 12.9 17.5 12.9H6.5Q5.7 12.9 4.9 12.6Q4.2 12.3 3.7 11.7Q3.1 11.2 2.8 10.4Q2.5 9.7 2.5 8.9V6.9Q2.5 6.1 2.8 5.3Q3.1 4.6 3.7 4.1Q4.2 3.5 4.9 3.2Q5.7 2.9 6.5 2.9Z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
