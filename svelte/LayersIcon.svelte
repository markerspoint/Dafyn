<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.12 3.44L20.01 7Q21.12 7.57 20.01 8.15L13.12 11.69Q12 12.26 10.88 11.69L3.99 8.15Q2.88 7.57 3.99 7L10.88 3.44Q12 2.88 13.12 3.44z'/><path d='M2.88 12L10.88 16.12Q12 16.69 13.12 16.12L21.12 12'/><path d='M2.88 16.43L10.88 20.56Q12 21.12 13.12 20.56L21.12 16.43'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.04 4.03L19.46 7.34Q20.5 7.87 19.46 8.41L13.04 11.71Q12 12.24 10.96 11.71L4.54 8.41Q3.5 7.87 4.54 7.34L10.96 4.03Q12 3.5 13.04 4.03z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 12L10.96 15.84Q12 16.37 13.04 15.84L20.5 12' stroke-width='1.5'/><path d='M3.5 16.13L10.96 19.97Q12 20.5 13.04 19.97L20.5 16.13' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M13.12 3.44L20.01 7Q21.12 7.57 20.01 8.15L13.12 11.69Q12 12.26 10.88 11.69L3.99 8.15Q2.88 7.57 3.99 7L10.88 3.44Q12 2.88 13.12 3.44z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.12 3.44L20.01 7Q21.12 7.57 20.01 8.15L13.12 11.69Q12 12.26 10.88 11.69L3.99 8.15Q2.88 7.57 3.99 7L10.88 3.44Q12 2.88 13.12 3.44z'/><path d='M2.88 12L10.88 16.12Q12 16.69 13.12 16.12L21.12 12'/><path d='M2.88 16.43L10.88 20.56Q12 21.12 13.12 20.56L21.12 16.43'/></g>", "color": "<g fill=\"#ec4899\" stroke=\"#ec4899\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.04 4.03L19.46 7.34Q20.5 7.87 19.46 8.41L13.04 11.71Q12 12.24 10.96 11.71L4.54 8.41Q3.5 7.87 4.54 7.34L10.96 4.03Q12 3.5 13.04 4.03z'/></g><g fill=\"none\" stroke=\"#ec4899\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 12L10.96 15.84Q12 16.37 13.04 15.84L20.5 12' stroke-width='1.5'/><path d='M3.5 16.13L10.96 19.97Q12 20.5 13.04 19.97L20.5 16.13' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
