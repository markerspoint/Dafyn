<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.72 7.44l10.56 9.12-5.28 4.56V2.88l5.28 4.56-10.56 9.12'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><polygon points='12 3.5 16.92 7.75 12 12'/><polygon points='12 12 16.92 16.25 12 20.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.08 7.75l9.84 8.5-4.92 4.25V3.5l4.92 4.25-9.84 8.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><polygon points='12 2.88 17.28 7.44 12 12'/><polygon points='12 12 17.28 16.56 12 21.12'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.72 7.44l10.56 9.12-5.28 4.56V2.88l5.28 4.56-10.56 9.12'/></g>", "color": "<g fill=\"#7dd3fc\" stroke=\"#7dd3fc\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><polygon points='12 3.5 16.92 7.75 12 12'/><polygon points='12 12 16.92 16.25 12 20.5'/></g><g fill=\"none\" stroke=\"#7dd3fc\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.08 7.75l9.84 8.5-4.92 4.25V3.5l4.92 4.25-9.84 8.5'/></g><g fill=\"#0ea5e9\" stroke=\"none\"><path d='M12.7 2.7 17.6 7Q17.7 7.1 17.8 7.3Q17.9 7.5 17.9 7.7Q17.9 7.9 17.9 8.1Q17.8 8.3 17.7 8.4Q17.6 8.5 17.6 8.5L13.5 12L12.7 11.2Q12.4 11 12 11Q11.8 11 11.6 11.1Q11.4 11.2 11.3 11.3Q11.2 11.4 11.1 11.6Q11 11.8 11 12V3.5Q11 3.3 11.1 3.1Q11.2 2.9 11.3 2.8Q11.4 2.7 11.6 2.6Q11.8 2.5 12 2.5Q12.4 2.5 12.7 2.7Z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
