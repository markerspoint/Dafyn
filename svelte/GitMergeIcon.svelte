<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6.9' cy='5.93' r='2.43'/><circle cx='6.9' cy='18.07' r='2.43'/><circle cx='17.1' cy='14.91' r='2.43'/><path d='M6.9 8.36v7.29M6.9 8.36c0 3.89 2.67 6.56 7.53 6.56'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6.9' cy='5.93' r='2.43'/><circle cx='6.9' cy='18.07' r='2.43'/><circle cx='17.1' cy='14.91' r='2.43'/><path d='M6.9 8.36v7.29M6.9 8.36c0 3.89 2.67 6.56 7.53 6.56' fill='none'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='6.9' cy='5.93' r='2.43'/><circle cx='6.9' cy='18.07' r='2.43'/><circle cx='17.1' cy='14.91' r='2.43'/><path d='M6.9 8.36v7.29M6.9 8.36c0 3.89 2.67 6.56 7.53 6.56' fill='none'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6.9' cy='5.93' r='2.43'/><circle cx='6.9' cy='18.07' r='2.43'/><circle cx='17.1' cy='14.91' r='2.43'/><path d='M6.9 8.36v7.29M6.9 8.36c0 3.89 2.67 6.56 7.53 6.56'/></g>", "color": "<g fill=\"#3b82f6\" stroke=\"#3b82f6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6.9' cy='5.93' r='2.43'/><circle cx='6.9' cy='18.07' r='2.43'/><circle cx='17.1' cy='14.91' r='2.43'/><path d='M6.9 8.36v7.29M6.9 8.36c0 3.89 2.67 6.56 7.53 6.56' fill='none'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
