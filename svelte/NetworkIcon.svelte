<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='2.67'/><circle cx='5.44' cy='5.44' r='1.94'/><circle cx='18.56' cy='5.44' r='1.94'/><circle cx='5.44' cy='18.56' r='1.94'/><circle cx='18.56' cy='18.56' r='1.94'/><path d='M7.24 7.24l2.82 2.82M16.76 7.24 13.94 10.06M7.24 16.76 10.06 13.94M16.76 16.76 13.94 13.94'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='2.67'/><circle cx='5.44' cy='5.44' r='1.94'/><circle cx='18.56' cy='5.44' r='1.94'/><circle cx='5.44' cy='18.56' r='1.94'/><circle cx='18.56' cy='18.56' r='1.94'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.24 7.24l2.82 2.82M16.76 7.24 13.94 10.06M7.24 16.76 10.06 13.94M16.76 16.76 13.94 13.94'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='12' cy='12' r='2.67'/><circle cx='5.44' cy='5.44' r='1.94'/><circle cx='18.56' cy='5.44' r='1.94'/><circle cx='5.44' cy='18.56' r='1.94'/><circle cx='18.56' cy='18.56' r='1.94'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='2.67'/><circle cx='5.44' cy='5.44' r='1.94'/><circle cx='18.56' cy='5.44' r='1.94'/><circle cx='5.44' cy='18.56' r='1.94'/><circle cx='18.56' cy='18.56' r='1.94'/><path d='M7.24 7.24l2.82 2.82M16.76 7.24 13.94 10.06M7.24 16.76 10.06 13.94M16.76 16.76 13.94 13.94'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
