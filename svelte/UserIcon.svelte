<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='7.44' r='4.56'/><path d='M3.95 21.12v-0.81a5.9 5.9 0 0 1 5.9 -5.9h4.29a5.9 5.9 0 0 1 5.9 5.9v0.81z'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='7.75' r='4.25'/><path d='M4.5 20.5v-.75a5.5 5.5 0 0 1 5.5-5.5h4a5.5 5.5 0 0 1 5.5 5.5v.75z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='12' cy='7.44' r='4.56'/><path d='M3.95 21.12v-0.81a5.9 5.9 0 0 1 5.9 -5.9h4.29a5.9 5.9 0 0 1 5.9 5.9v0.81z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='7.44' r='4.56'/><path d='M3.95 21.12v-0.81a5.9 5.9 0 0 1 5.9 -5.9h4.29a5.9 5.9 0 0 1 5.9 5.9v0.81z'/></g>", "color": "<g fill=\"#93c5fd\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='7.75' r='4.25'/><path d='M4.5 20.5v-.75a5.5 5.5 0 0 1 5.5-5.5h4a5.5 5.5 0 0 1 5.5 5.5v.75z'/></g><g fill=\"#3b82f6\" stroke=\"none\"><path d='M6.7 7.8Q6.8 6.7 7.2 5.7Q7.6 4.8 8.3 4Q9 3.3 10 2.9Q10.9 2.5 12 2.5Q13.1 2.5 14 2.9Q15 3.3 15.7 4Q16.4 4.8 16.8 5.7Q17.2 6.7 17.2 7.7Q17.2 8.8 16.8 9.8Q16.4 10.7 15.7 11.5Q15 12.2 14 12.6Q13.1 13 12 13Q10.9 13 10 12.6Q9 12.2 8.3 11.5Q7.6 10.7 7.2 9.8Q6.8 8.8 6.7 7.8Z'/></g>", "tonal": "<g opacity=\".35\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='7.75' r='4.25'/><path d='M4.5 20.5v-.75a5.5 5.5 0 0 1 5.5-5.5h4a5.5 5.5 0 0 1 5.5 5.5v.75z'/></g></g><g fill=\"currentColor\" stroke=\"none\"><path d='M6.7 7.8Q6.8 6.7 7.2 5.7Q7.6 4.8 8.3 4Q9 3.3 10 2.9Q10.9 2.5 12 2.5Q13.1 2.5 14 2.9Q15 3.3 15.7 4Q16.4 4.8 16.8 5.7Q17.2 6.7 17.2 7.7Q17.2 8.8 16.8 9.8Q16.4 10.7 15.7 11.5Q15 12.2 14 12.6Q13.1 13 12 13Q10.9 13 10 12.6Q9 12.2 8.3 11.5Q7.6 10.7 7.2 9.8Q6.8 8.8 6.7 7.8Z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
