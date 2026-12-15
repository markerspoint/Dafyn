<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14.5 13.5V2.5C11.5 3.25 9.5 6.75 9.5 11.25v2.25z' transform='translate(-.75 .75) rotate(45 12 12)'/><path d='M12 13.5v8' transform='translate(-.75 .75) rotate(45 12 12)'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14.5 13.5V2.5C11.5 3.25 9.5 6.75 9.5 11.25v2.25z' transform='translate(-.75 .75) rotate(45 12 12)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 13.5v8' transform='translate(-.75 .75) rotate(45 12 12)'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M14.5 13.5V2.5C11.5 3.25 9.5 6.75 9.5 11.25v2.25z' transform='translate(-.75 .75) rotate(45 12 12)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14.5 13.5V2.5C11.5 3.25 9.5 6.75 9.5 11.25v2.25z' transform='translate(-.75 .75) rotate(45 12 12)'/><path d='M12 13.5v8' transform='translate(-.75 .75) rotate(45 12 12)'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
