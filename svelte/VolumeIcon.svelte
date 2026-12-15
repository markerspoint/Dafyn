<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.98 9.03L6.22 9.03Q7.21 9.03 7.96 8.39L11.25 5.6Q12.15 4.83 12.15 6.02L12.15 17.98Q12.15 19.17 11.25 18.4L7.96 15.61Q7.21 14.97 6.22 14.97L4.98 14.97Q3.5 14.97 3.5 13.48L3.5 10.52Q3.5 9.03 4.98 9.03z'/><path d='M15.61 9.28a3.96 3.96 0 0 1 0 5.44'/><path d='M18.33 6.56a7.91 7.91 0 0 1 0 10.88'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.98 9.03L6.22 9.03Q7.21 9.03 7.96 8.39L11.25 5.6Q12.15 4.83 12.15 6.02L12.15 17.98Q12.15 19.17 11.25 18.4L7.96 15.61Q7.21 14.97 6.22 14.97L4.98 14.97Q3.5 14.97 3.5 13.48L3.5 10.52Q3.5 9.03 4.98 9.03z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M15.61 9.28a3.96 3.96 0 0 1 0 5.44'/><path d='M18.33 6.56a7.91 7.91 0 0 1 0 10.88'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M4.98 9.03L6.22 9.03Q7.21 9.03 7.96 8.39L11.25 5.6Q12.15 4.83 12.15 6.02L12.15 17.98Q12.15 19.17 11.25 18.4L7.96 15.61Q7.21 14.97 6.22 14.97L4.98 14.97Q3.5 14.97 3.5 13.48L3.5 10.52Q3.5 9.03 4.98 9.03z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.98 9.03L6.22 9.03Q7.21 9.03 7.96 8.39L11.25 5.6Q12.15 4.83 12.15 6.02L12.15 17.98Q12.15 19.17 11.25 18.4L7.96 15.61Q7.21 14.97 6.22 14.97L4.98 14.97Q3.5 14.97 3.5 13.48L3.5 10.52Q3.5 9.03 4.98 9.03z'/><path d='M15.61 9.28a3.96 3.96 0 0 1 0 5.44'/><path d='M18.33 6.56a7.91 7.91 0 0 1 0 10.88'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
