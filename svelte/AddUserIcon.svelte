<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='9.47' cy='7.57' r='4.06'/><path d='M2.88 19.47a6.59 6.59 0 0 1 13.18 0 1.01 1.01 0 0 1 -1.01 1.01H3.88a1.01 1.01 0 0 1 -1.01 -1.01z'/><path d='M18.59 8.32v5.07M16.06 10.86h5.07'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='9.64' cy='7.87' r='3.78'/><path d='M3.5 18.96a6.14 6.14 0 0 1 12.28 0 0.94 0.94 0 0 1 -0.94 0.94H4.44a0.94 0.94 0 0 1 -0.94 -0.94z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M18.14 8.57v4.72M15.78 10.94h4.72' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='9.47' cy='7.57' r='4.06'/><path d='M2.88 19.47a6.59 6.59 0 0 1 13.18 0 1.01 1.01 0 0 1 -1.01 1.01H3.88a1.01 1.01 0 0 1 -1.01 -1.01z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='9.47' cy='7.57' r='4.06'/><path d='M2.88 19.47a6.59 6.59 0 0 1 13.18 0 1.01 1.01 0 0 1 -1.01 1.01H3.88a1.01 1.01 0 0 1 -1.01 -1.01z'/><path d='M18.59 8.32v5.07M16.06 10.86h5.07'/></g>", "color": "<g fill=\"#93c5fd\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='9.64' cy='7.87' r='3.78'/><path d='M3.5 18.96a6.14 6.14 0 0 1 12.28 0 0.94 0.94 0 0 1 -0.94 0.94H4.44a0.94 0.94 0 0 1 -0.94 -0.94z'/></g><g fill=\"none\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M18.14 8.57v4.72M15.78 10.94h4.72' stroke-width='1.5'/></g><g fill=\"#3b82f6\" stroke=\"none\"><path d='M4.9 7.9Q4.9 6.9 5.2 6Q5.6 5.2 6.3 4.5Q6.9 3.8 7.8 3.5Q8.7 3.1 9.6 3.1Q10.6 3.1 11.5 3.5Q12.4 3.8 13 4.5Q13.7 5.2 14 6Q14.4 6.9 14.4 7.9Q14.4 8.8 14 9.7Q13.7 10.6 13 11.2Q12.5 11.8 11.8 12.1Q11.6 12.2 11.5 12.3Q10.6 12.7 9.6 12.7Q8.7 12.7 7.8 12.3Q7.6 12.2 7.5 12.1Q6.8 11.8 6.3 11.2Q5.6 10.6 5.2 9.7Q4.9 8.8 4.9 7.9Z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
