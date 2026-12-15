<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse cx='7.15' cy='18.16' rx='2.98' ry='2.24' transform='rotate(-20 7.15 18.16)'/><ellipse cx='16.84' cy='16.18' rx='2.98' ry='2.24' transform='rotate(-20 16.84 16.18)'/><path d='M9.89 5.49L19.58 3.5V6.24L9.89 8.22z'/><path d='M9.89 17.42V8.22M19.58 15.43V6.24'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse cx='7.15' cy='18.16' rx='2.98' ry='2.24' transform='rotate(-20 7.15 18.16)'/><ellipse cx='16.84' cy='16.18' rx='2.98' ry='2.24' transform='rotate(-20 16.84 16.18)'/><path d='M9.89 5.49L19.58 3.5V6.24L9.89 8.22z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.89 17.42V8.22M19.58 15.43V6.24' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><ellipse cx='7.15' cy='18.16' rx='2.98' ry='2.24' transform='rotate(-20 7.15 18.16)'/><ellipse cx='16.84' cy='16.18' rx='2.98' ry='2.24' transform='rotate(-20 16.84 16.18)'/><path d='M9.89 5.49L19.58 3.5V6.24L9.89 8.22z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse cx='7.15' cy='18.16' rx='2.98' ry='2.24' transform='rotate(-20 7.15 18.16)'/><ellipse cx='16.84' cy='16.18' rx='2.98' ry='2.24' transform='rotate(-20 16.84 16.18)'/><path d='M9.89 5.49L19.58 3.5V6.24L9.89 8.22z'/><path d='M9.89 17.42V8.22M19.58 15.43V6.24'/></g>", "color": "<g fill=\"#14b8a6\" stroke=\"#14b8a6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse cx='7.15' cy='18.16' rx='2.98' ry='2.24' transform='rotate(-20 7.15 18.16)'/><ellipse cx='16.84' cy='16.18' rx='2.98' ry='2.24' transform='rotate(-20 16.84 16.18)'/><path d='M9.89 5.49L19.58 3.5V6.24L9.89 8.22z'/></g><g fill=\"none\" stroke=\"#14b8a6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.89 17.42V8.22M19.58 15.43V6.24' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
