<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='9.36' cy='7.67' r='3.84'/><path d='M2.88 20.17v-0.24A5.76 5.76 0 0 1 8.64 14.16h1.44a5.76 5.76 0 0 1 5.76 5.76v0.24'/><path d='M16.56 11.28l1.69 1.69 2.88 -3.12'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='9.54' cy='7.97' r='3.58'/><path d='M3.5 19.61v-0.22A5.37 5.37 0 0 1 8.87 14.01h1.34a5.37 5.37 0 0 1 5.37 5.37v0.22z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M16.25 11.33l1.57 1.57 2.68 -2.91' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='9.36' cy='7.67' r='3.84'/><path d='M2.88 20.17v-0.24A5.76 5.76 0 0 1 8.64 14.16h1.44a5.76 5.76 0 0 1 5.76 5.76v0.24z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='9.36' cy='7.67' r='3.84'/><path d='M2.88 20.17v-0.24A5.76 5.76 0 0 1 8.64 14.16h1.44a5.76 5.76 0 0 1 5.76 5.76v0.24'/><path d='M16.56 11.28l1.69 1.69 2.88 -3.12'/></g>", "color": "<g fill=\"#86efac\" stroke=\"#86efac\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='9.54' cy='7.97' r='3.58'/><path d='M3.5 19.61v-0.22A5.37 5.37 0 0 1 8.87 14.01h1.34a5.37 5.37 0 0 1 5.37 5.37v0.22z'/></g><g fill=\"none\" stroke=\"#86efac\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M16.25 11.33l1.57 1.57 2.68 -2.91' stroke-width='1.5'/></g><g fill=\"#22c55e\" stroke=\"none\"><path d='M5 8Q5 7 5.3 6.2Q5.7 5.4 6.3 4.7Q6.9 4.1 7.8 3.8Q8.6 3.4 9.5 3.4Q10.5 3.4 11.3 3.8Q12.1 4.1 12.8 4.7Q13.4 5.4 13.8 6.2Q14.1 7 14.1 8Q14.1 8.9 13.8 9.8Q13.4 10.6 12.8 11.2Q12.1 11.8 11.3 12.2Q10.5 12.6 9.5 12.6Q8.6 12.6 7.8 12.2Q6.9 11.8 6.3 11.2Q5.7 10.6 5.3 9.8Q5 8.9 5 8Z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
