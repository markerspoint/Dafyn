<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.7 20.5H7.64a3.68 3.68 0 0 1 -3.68 -3.68V7.18a3.68 3.68 0 0 1 3.68 -3.68h4.14a3.68 3.68 0 0 1 3.68 3.68v3.22'/><path d='M7.64 7.64h4.14M7.64 11.08h0.46'/><path d='M13.61 13.15h3.45l2.99 3.22-2.99 3.22H13.61a1.38 1.38 0 0 1 -1.38 -1.38v-3.68a1.38 1.38 0 0 1 1.38 -1.38z'/><circle cx='14.76' cy='16.36' r='0.78' fill='currentColor' stroke='none'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.64 7.64h4.14M7.64 11.08h0.46'/><circle cx='14.76' cy='16.36' r='1.01' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.7 20.5H7.64a3.68 3.68 0 0 1 -3.68 -3.68V7.18a3.68 3.68 0 0 1 3.68 -3.68h4.14a3.68 3.68 0 0 1 3.68 3.68v3.22H12.23a2.53 2.53 0 0 0 -2.53 2.53z'/><path d='M13.61 13.15h3.45l2.99 3.22-2.99 3.22H13.61a1.38 1.38 0 0 1 -1.38 -1.38v-3.68a1.38 1.38 0 0 1 1.38 -1.38z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M9.7 20.5H7.64a3.68 3.68 0 0 1 -3.68 -3.68V7.18a3.68 3.68 0 0 1 3.68 -3.68h4.14a3.68 3.68 0 0 1 3.68 3.68v3.22H12.23a2.53 2.53 0 0 0 -2.53 2.53z'/><path d='M13.61 13.15h3.45l2.99 3.22-2.99 3.22H13.61a1.38 1.38 0 0 1 -1.38 -1.38v-3.68a1.38 1.38 0 0 1 1.38 -1.38z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.7 20.5H7.64a3.68 3.68 0 0 1 -3.68 -3.68V7.18a3.68 3.68 0 0 1 3.68 -3.68h4.14a3.68 3.68 0 0 1 3.68 3.68v3.22'/><path d='M7.64 7.64h4.14M7.64 11.08h0.46'/><path d='M13.61 13.15h3.45l2.99 3.22-2.99 3.22H13.61a1.38 1.38 0 0 1 -1.38 -1.38v-3.68a1.38 1.38 0 0 1 1.38 -1.38z'/><circle cx='14.76' cy='16.36' r='0.78' fill='currentColor' stroke='none'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
