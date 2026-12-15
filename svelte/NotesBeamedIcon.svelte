<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse cx='6.5' cy='18' rx='3' ry='2.25' transform='rotate(-20 6.5 18)'/><ellipse cx='16.25' cy='16' rx='3' ry='2.25' transform='rotate(-20 16.25 16)'/><path d='M9.25 5.25L19 3.25V6L9.25 8z'/><path d='M9.25 17.25V8M19 15.25V6'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse cx='6.5' cy='18' rx='3' ry='2.25' transform='rotate(-20 6.5 18)'/><ellipse cx='16.25' cy='16' rx='3' ry='2.25' transform='rotate(-20 16.25 16)'/><path d='M9.25 5.25L19 3.25V6L9.25 8z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.25 17.25V8M19 15.25V6'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><ellipse cx='6.5' cy='18' rx='3' ry='2.25' transform='rotate(-20 6.5 18)'/><ellipse cx='16.25' cy='16' rx='3' ry='2.25' transform='rotate(-20 16.25 16)'/><path d='M9.25 5.25L19 3.25V6L9.25 8z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse cx='6.5' cy='18' rx='3' ry='2.25' transform='rotate(-20 6.5 18)'/><ellipse cx='16.25' cy='16' rx='3' ry='2.25' transform='rotate(-20 16.25 16)'/><path d='M9.25 5.25L19 3.25V6L9.25 8z'/><path d='M9.25 17.25V8M19 15.25V6'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
