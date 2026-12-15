<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='8.78' cy='17.37' r='3.76'/><path d='M12.54 17.37V3.41'/><path d='M12.54 2.88l4.72 1.82a2.68 2.68 0 0 1 1.72 2.47v2.42L12.54 7.17z'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='9' cy='17' r='3.5'/><path d='M12.5 3.5l4.4 1.7a2.5 2.5 0 0 1 1.6 2.3v2.25L12.5 7.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.5 17V7' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='8.78' cy='17.37' r='3.76'/><path d='M12.54 2.88l4.72 1.82a2.68 2.68 0 0 1 1.72 2.47v2.42L12.54 7.17z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='8.78' cy='17.37' r='3.76'/><path d='M12.54 17.37V3.41'/><path d='M12.54 2.88l4.72 1.82a2.68 2.68 0 0 1 1.72 2.47v2.42L12.54 7.17z'/></g>", "color": "<g fill=\"#5eead4\" stroke=\"#5eead4\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='9' cy='17' r='3.5'/><path d='M12.5 3.5l4.4 1.7a2.5 2.5 0 0 1 1.6 2.3v2.25L12.5 7.5z'/></g><g fill=\"none\" stroke=\"#5eead4\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.5 17V7' stroke-width='1.5'/></g><g fill=\"#14b8a6\" stroke=\"none\"><path d='M12.9 2.6 17.3 4.3Q17.8 4.5 18.2 4.8Q18.6 5.1 18.9 5.5Q19.2 6 19.3 6.5Q19.5 7 19.5 7.5L19.5 9.8Q19.5 9.9 19.4 10.1Q19.3 10.3 19.2 10.5Q19.1 10.6 18.9 10.7Q18.7 10.8 18.5 10.8Q18.3 10.8 18.1 10.7L12.1 8.4Q11.9 8.3 11.8 8.2Q11.7 8.1 11.7 8.1Q11.5 7.8 11.5 7.5V3.5Q11.5 3.3 11.6 3.1Q11.7 2.9 11.8 2.8Q11.9 2.7 12.1 2.6Q12.3 2.5 12.5 2.5Q12.7 2.5 12.9 2.6Z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
