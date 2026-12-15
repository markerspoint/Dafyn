<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='2.75'/><circle cx='5.25' cy='5.25' r='2'/><circle cx='18.75' cy='5.25' r='2'/><circle cx='5.25' cy='18.75' r='2'/><circle cx='18.75' cy='18.75' r='2'/><path d='M7.1 7.1l2.9 2.9M16.9 7.1 14 10M7.1 16.9 10 14M16.9 16.9 14 14'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='2.75'/><circle cx='5.25' cy='5.25' r='2'/><circle cx='18.75' cy='5.25' r='2'/><circle cx='5.25' cy='18.75' r='2'/><circle cx='18.75' cy='18.75' r='2'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.1 7.1l2.9 2.9M16.9 7.1 14 10M7.1 16.9 10 14M16.9 16.9 14 14'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='12' cy='12' r='2.75'/><circle cx='5.25' cy='5.25' r='2'/><circle cx='18.75' cy='5.25' r='2'/><circle cx='5.25' cy='18.75' r='2'/><circle cx='18.75' cy='18.75' r='2'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='2.75'/><circle cx='5.25' cy='5.25' r='2'/><circle cx='18.75' cy='5.25' r='2'/><circle cx='5.25' cy='18.75' r='2'/><circle cx='18.75' cy='18.75' r='2'/><path d='M7.1 7.1l2.9 2.9M16.9 7.1 14 10M7.1 16.9 10 14M16.9 16.9 14 14'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
