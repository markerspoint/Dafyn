<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6.27' cy='5.48' r='2.61'/><circle cx='6.27' cy='18.52' r='2.61'/><circle cx='17.73' cy='18.52' r='2.61'/><path d='M6.27 8.09v7.83M17.73 15.91V9.39a3.12 3.12 0 0 0 -3.12 -3.12H11.22M13.82 3.66l-2.61 2.61 2.61 2.61'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6.66' cy='5.93' r='2.43'/><circle cx='6.66' cy='18.07' r='2.43'/><circle cx='17.34' cy='18.07' r='2.43'/><path d='M6.66 8.36v7.29M17.34 15.64V9.57a2.91 2.91 0 0 0 -2.91 -2.91H11.27M13.7 4.23l-2.43 2.43 2.43 2.43' fill='none'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='6.27' cy='5.48' r='2.61'/><circle cx='6.27' cy='18.52' r='2.61'/><circle cx='17.73' cy='18.52' r='2.61'/><path d='M6.27 8.09v7.83M17.73 15.91V9.39a3.12 3.12 0 0 0 -3.12 -3.12H11.22M13.82 3.66l-2.61 2.61 2.61 2.61' fill='none'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6.27' cy='5.48' r='2.61'/><circle cx='6.27' cy='18.52' r='2.61'/><circle cx='17.73' cy='18.52' r='2.61'/><path d='M6.27 8.09v7.83M17.73 15.91V9.39a3.12 3.12 0 0 0 -3.12 -3.12H11.22M13.82 3.66l-2.61 2.61 2.61 2.61'/></g>", "color": "<g fill=\"#8b5cf6\" stroke=\"#8b5cf6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6.66' cy='5.93' r='2.43'/><circle cx='6.66' cy='18.07' r='2.43'/><circle cx='17.34' cy='18.07' r='2.43'/><path d='M6.66 8.36v7.29M17.34 15.64V9.57a2.91 2.91 0 0 0 -2.91 -2.91H11.27M13.7 4.23l-2.43 2.43 2.43 2.43' fill='none'/></g>", "tonal": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6.66' cy='5.93' r='2.43'/><circle cx='6.66' cy='18.07' r='2.43'/><circle cx='17.34' cy='18.07' r='2.43'/><path d='M6.66 8.36v7.29M17.34 15.64V9.57a2.91 2.91 0 0 0 -2.91 -2.91H11.27M13.7 4.23l-2.43 2.43 2.43 2.43' fill='none'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
