<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='8.78' y='3.5' width='6.43' height='4.59' rx='1.84'/><rect x='3.5' y='15.91' width='5.97' height='4.59' rx='1.84'/><rect x='14.53' y='15.91' width='5.97' height='4.59' rx='1.84'/><path d='M12 8.09V12M6.49 15.91v-1.61a1.84 1.84 0 0 1 1.84 -1.84h7.35a1.84 1.84 0 0 1 1.84 1.84v1.61'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='8.78' y='3.5' width='6.43' height='4.59' rx='1.84'/><rect x='3.5' y='15.91' width='5.97' height='4.59' rx='1.84'/><rect x='14.53' y='15.91' width='5.97' height='4.59' rx='1.84'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 8.09V12M6.49 15.91v-1.61a1.84 1.84 0 0 1 1.84 -1.84h7.35a1.84 1.84 0 0 1 1.84 1.84v1.61'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='8.78' y='3.5' width='6.43' height='4.59' rx='1.84'/><rect x='3.5' y='15.91' width='5.97' height='4.59' rx='1.84'/><rect x='14.53' y='15.91' width='5.97' height='4.59' rx='1.84'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='8.78' y='3.5' width='6.43' height='4.59' rx='1.84'/><rect x='3.5' y='15.91' width='5.97' height='4.59' rx='1.84'/><rect x='14.53' y='15.91' width='5.97' height='4.59' rx='1.84'/><path d='M12 8.09V12M6.49 15.91v-1.61a1.84 1.84 0 0 1 1.84 -1.84h7.35a1.84 1.84 0 0 1 1.84 1.84v1.61'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
