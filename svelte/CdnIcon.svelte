<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='3.25'/><circle cx='5.25' cy='5.25' r='2.25'/><circle cx='18.75' cy='5.25' r='2.25'/><circle cx='5.25' cy='18.75' r='2.25'/><circle cx='18.75' cy='18.75' r='2.25'/><path d='M6.9 6.9l2.75 2.75M17.1 6.9l-2.75 2.75M6.9 17.1l2.75-2.75M17.1 17.1l-2.75-2.75'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='3.25'/><circle cx='5.25' cy='5.25' r='2.25'/><circle cx='18.75' cy='5.25' r='2.25'/><circle cx='5.25' cy='18.75' r='2.25'/><circle cx='18.75' cy='18.75' r='2.25'/><path d='M6.9 6.9l2.75 2.75M17.1 6.9l-2.75 2.75M6.9 17.1l2.75-2.75M17.1 17.1l-2.75-2.75'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='12' cy='12' r='3.25'/><circle cx='5.25' cy='5.25' r='2.25'/><circle cx='18.75' cy='5.25' r='2.25'/><circle cx='5.25' cy='18.75' r='2.25'/><circle cx='18.75' cy='18.75' r='2.25'/><path d='M6.9 6.9l2.75 2.75M17.1 6.9l-2.75 2.75M6.9 17.1l2.75-2.75M17.1 17.1l-2.75-2.75'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='3.25'/><circle cx='5.25' cy='5.25' r='2.25'/><circle cx='18.75' cy='5.25' r='2.25'/><circle cx='5.25' cy='18.75' r='2.25'/><circle cx='18.75' cy='18.75' r='2.25'/><path d='M6.9 6.9l2.75 2.75M17.1 6.9l-2.75 2.75M6.9 17.1l2.75-2.75M17.1 17.1l-2.75-2.75'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
