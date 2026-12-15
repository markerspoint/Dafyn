<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.88 3.95h13.96M2.88 9.32h13.96M2.88 14.68h6.98'/><circle cx='15.76' cy='17.37' r='2.68'/><path d='M18.44 17.37V10.39l2.68 -1.07'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='15.5' cy='17' r='2.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 4.5h13M3.5 9.5h13M3.5 14.5h6.5'/><path d='M18 17V10.5l2.5 -1'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='15.76' cy='17.37' r='2.68'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.88 3.95h13.96M2.88 9.32h13.96M2.88 14.68h6.98'/><circle cx='15.76' cy='17.37' r='2.68'/><path d='M18.44 17.37V10.39l2.68 -1.07'/></g>", "color": "<g fill=\"#fca5a5\" stroke=\"#fca5a5\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='15.5' cy='17' r='2.5'/></g><g fill=\"none\" stroke=\"#fca5a5\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 4.5h13M3.5 9.5h13M3.5 14.5h6.5'/><path d='M18 17V10.5l2.5 -1'/></g><g fill=\"#ef4444\" stroke=\"none\"><path d='M3.5 3.5H16.5Q16.7 3.5 16.9 3.6Q17.1 3.7 17.2 3.8Q17.3 3.9 17.4 4.1Q17.5 4.3 17.5 4.5Q17.5 4.7 17.4 4.9Q17.3 5.1 17.2 5.2Q17.1 5.3 16.9 5.4Q16.7 5.5 16.5 5.5H3.5Q3.3 5.5 3.1 5.4Q2.9 5.3 2.8 5.2Q2.7 5.1 2.6 4.9Q2.5 4.7 2.5 4.5Q2.5 4.3 2.6 4.1Q2.7 3.9 2.8 3.8Q2.9 3.7 3.1 3.6Q3.3 3.5 3.5 3.5Z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
