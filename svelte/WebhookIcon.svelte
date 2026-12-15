<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='5.75' r='2.75'/><circle cx='5.5' cy='17.5' r='2.75'/><circle cx='18.5' cy='17.5' r='2.75'/><path d='M10.4 8.1Q7.1 11 6.5 14.9M8.4 18.9Q12 20.4 15.6 18.9M17.5 14.9Q16.9 11 13.6 8.1'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='5.75' r='2.75'/><circle cx='5.5' cy='17.5' r='2.75'/><circle cx='18.5' cy='17.5' r='2.75'/><path d='M10.4 8.1Q7.1 11 6.5 14.9M8.4 18.9Q12 20.4 15.6 18.9M17.5 14.9Q16.9 11 13.6 8.1' fill='none'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='12' cy='5.75' r='2.75'/><circle cx='5.5' cy='17.5' r='2.75'/><circle cx='18.5' cy='17.5' r='2.75'/><path d='M10.4 8.1Q7.1 11 6.5 14.9M8.4 18.9Q12 20.4 15.6 18.9M17.5 14.9Q16.9 11 13.6 8.1' fill='none'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='5.75' r='2.75'/><circle cx='5.5' cy='17.5' r='2.75'/><circle cx='18.5' cy='17.5' r='2.75'/><path d='M10.4 8.1Q7.1 11 6.5 14.9M8.4 18.9Q12 20.4 15.6 18.9M17.5 14.9Q16.9 11 13.6 8.1'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
