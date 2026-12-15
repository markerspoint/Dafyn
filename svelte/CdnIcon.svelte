<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='3.3'/><circle cx='5.16' cy='5.16' r='2.28'/><circle cx='18.84' cy='5.16' r='2.28'/><circle cx='5.16' cy='18.84' r='2.28'/><circle cx='18.84' cy='18.84' r='2.28'/><path d='M6.83 6.83l2.79 2.79M17.17 6.83l-2.79 2.79M6.83 17.17l2.79 -2.79M17.17 17.17l-2.79 -2.79'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='3.07'/><circle cx='5.63' cy='5.63' r='2.12'/><circle cx='18.37' cy='5.63' r='2.12'/><circle cx='5.63' cy='18.37' r='2.12'/><circle cx='18.37' cy='18.37' r='2.12'/><path d='M7.18 7.18l2.6 2.6M16.82 7.18l-2.6 2.6M7.18 16.82l2.6 -2.6M16.82 16.82l-2.6 -2.6'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='12' cy='12' r='3.3'/><circle cx='5.16' cy='5.16' r='2.28'/><circle cx='18.84' cy='5.16' r='2.28'/><circle cx='5.16' cy='18.84' r='2.28'/><circle cx='18.84' cy='18.84' r='2.28'/><path d='M6.83 6.83l2.79 2.79M17.17 6.83l-2.79 2.79M6.83 17.17l2.79 -2.79M17.17 17.17l-2.79 -2.79'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='3.3'/><circle cx='5.16' cy='5.16' r='2.28'/><circle cx='18.84' cy='5.16' r='2.28'/><circle cx='5.16' cy='18.84' r='2.28'/><circle cx='18.84' cy='18.84' r='2.28'/><path d='M6.83 6.83l2.79 2.79M17.17 6.83l-2.79 2.79M6.83 17.17l2.79 -2.79M17.17 17.17l-2.79 -2.79'/></g>", "color": "<g fill=\"#22c55e\" stroke=\"#22c55e\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='3.07'/><circle cx='5.63' cy='5.63' r='2.12'/><circle cx='18.37' cy='5.63' r='2.12'/><circle cx='5.63' cy='18.37' r='2.12'/><circle cx='18.37' cy='18.37' r='2.12'/><path d='M7.18 7.18l2.6 2.6M16.82 7.18l-2.6 2.6M7.18 16.82l2.6 -2.6M16.82 16.82l-2.6 -2.6'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
