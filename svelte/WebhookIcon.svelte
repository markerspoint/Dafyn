<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='6.6' r='2.53'/><circle cx='6.03' cy='17.39' r='2.53'/><circle cx='17.97' cy='17.39' r='2.53'/><path d='M10.53 8.76Q7.5 11.42 6.95 15M8.69 18.68Q12 20.06 15.31 18.68M17.05 15Q16.5 11.42 13.47 8.76'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='6.6' r='2.53'/><circle cx='6.03' cy='17.39' r='2.53'/><circle cx='17.97' cy='17.39' r='2.53'/><path d='M10.53 8.76Q7.5 11.42 6.95 15M8.69 18.68Q12 20.06 15.31 18.68M17.05 15Q16.5 11.42 13.47 8.76' fill='none'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='12' cy='6.6' r='2.53'/><circle cx='6.03' cy='17.39' r='2.53'/><circle cx='17.97' cy='17.39' r='2.53'/><path d='M10.53 8.76Q7.5 11.42 6.95 15M8.69 18.68Q12 20.06 15.31 18.68M17.05 15Q16.5 11.42 13.47 8.76' fill='none'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='6.6' r='2.53'/><circle cx='6.03' cy='17.39' r='2.53'/><circle cx='17.97' cy='17.39' r='2.53'/><path d='M10.53 8.76Q7.5 11.42 6.95 15M8.69 18.68Q12 20.06 15.31 18.68M17.05 15Q16.5 11.42 13.47 8.76'/></g>", "color": "<g fill=\"#14b8a6\" stroke=\"#14b8a6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='6.6' r='2.53'/><circle cx='6.03' cy='17.39' r='2.53'/><circle cx='17.97' cy='17.39' r='2.53'/><path d='M10.53 8.76Q7.5 11.42 6.95 15M8.69 18.68Q12 20.06 15.31 18.68M17.05 15Q16.5 11.42 13.47 8.76' fill='none'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
