<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='9.53' cy='7.56' r='3.95'/><path d='M2.88 20.38v-0.25A5.91 5.91 0 0 1 8.79 14.22h1.48a5.91 5.91 0 0 1 5.91 5.91v0.25'/><path d='M17.67 8.79l3.46 3.46M21.12 8.79l-3.46 3.46'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='9.7' cy='7.86' r='3.68'/><path d='M3.5 19.81v-0.23A5.51 5.51 0 0 1 9.01 14.07h1.38a5.51 5.51 0 0 1 5.51 5.51v0.23z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M17.28 9.01l3.22 3.22M20.5 9.01l-3.22 3.22' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='9.53' cy='7.56' r='3.95'/><path d='M2.88 20.38v-0.25A5.91 5.91 0 0 1 8.79 14.22h1.48a5.91 5.91 0 0 1 5.91 5.91v0.25z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='9.53' cy='7.56' r='3.95'/><path d='M2.88 20.38v-0.25A5.91 5.91 0 0 1 8.79 14.22h1.48a5.91 5.91 0 0 1 5.91 5.91v0.25'/><path d='M17.67 8.79l3.46 3.46M21.12 8.79l-3.46 3.46'/></g>", "color": "<g fill=\"#93c5fd\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='9.7' cy='7.86' r='3.68'/><path d='M3.5 19.81v-0.23A5.51 5.51 0 0 1 9.01 14.07h1.38a5.51 5.51 0 0 1 5.51 5.51v0.23z'/></g><g fill=\"none\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M17.28 9.01l3.22 3.22M20.5 9.01l-3.22 3.22' stroke-width='1.5'/></g><g fill=\"#3b82f6\" stroke=\"none\"><path d='M5 7.9Q5 6.9 5.4 6Q5.7 5.2 6.4 4.6Q7 3.9 7.9 3.5Q8.7 3.2 9.7 3.2Q10.7 3.2 11.5 3.5Q12.4 3.9 13 4.6Q13.7 5.2 14 6Q14.4 6.9 14.4 7.9Q14.4 8.8 14 9.7Q13.7 10.5 13 11.2Q12.4 11.8 11.5 12.2Q10.7 12.5 9.7 12.5Q8.7 12.5 7.9 12.2Q7 11.8 6.4 11.2Q5.7 10.5 5.4 9.7Q5 8.8 5 7.9Z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
