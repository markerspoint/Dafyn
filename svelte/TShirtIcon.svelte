<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.25 4.88Q12 6 10.75 4.88L10.06 4.25Q9.5 3.75 8.78 3.97L6.45 4.7Q5.5 5 4.96 5.84L3.16 8.62Q2.75 9.25 3.39 9.64L4.61 10.36Q5.25 10.75 5.84 10.28L6.11 10.06Q6.5 9.75 6.5 10.25L6.5 18.5Q6.5 20.25 8.25 20.25L12 20.25L15.75 20.25Q17.5 20.25 17.5 18.5L17.5 10.25Q17.5 9.75 17.89 10.06L18.16 10.28Q18.75 10.75 19.39 10.36L20.61 9.64Q21.25 9.25 20.84 8.62L19.04 5.84Q18.5 5 17.55 4.7L15.22 3.97Q14.5 3.75 13.94 4.25z'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.25 4.88Q12 6 10.75 4.88L10.06 4.25Q9.5 3.75 8.78 3.97L6.45 4.7Q5.5 5 4.96 5.84L3.16 8.62Q2.75 9.25 3.39 9.64L4.61 10.36Q5.25 10.75 5.84 10.28L6.11 10.06Q6.5 9.75 6.5 10.25L6.5 18.5Q6.5 20.25 8.25 20.25L12 20.25L15.75 20.25Q17.5 20.25 17.5 18.5L17.5 10.25Q17.5 9.75 17.89 10.06L18.16 10.28Q18.75 10.75 19.39 10.36L20.61 9.64Q21.25 9.25 20.84 8.62L19.04 5.84Q18.5 5 17.55 4.7L15.22 3.97Q14.5 3.75 13.94 4.25z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><path d='M13.25 4.88Q12 6 10.75 4.88L10.06 4.25Q9.5 3.75 8.78 3.97L6.45 4.7Q5.5 5 4.96 5.84L3.16 8.62Q2.75 9.25 3.39 9.64L4.61 10.36Q5.25 10.75 5.84 10.28L6.11 10.06Q6.5 9.75 6.5 10.25L6.5 18.5Q6.5 20.25 8.25 20.25L12 20.25L15.75 20.25Q17.5 20.25 17.5 18.5L17.5 10.25Q17.5 9.75 17.89 10.06L18.16 10.28Q18.75 10.75 19.39 10.36L20.61 9.64Q21.25 9.25 20.84 8.62L19.04 5.84Q18.5 5 17.55 4.7L15.22 3.97Q14.5 3.75 13.94 4.25z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.25 4.88Q12 6 10.75 4.88L10.06 4.25Q9.5 3.75 8.78 3.97L6.45 4.7Q5.5 5 4.96 5.84L3.16 8.62Q2.75 9.25 3.39 9.64L4.61 10.36Q5.25 10.75 5.84 10.28L6.11 10.06Q6.5 9.75 6.5 10.25L6.5 18.5Q6.5 20.25 8.25 20.25L12 20.25L15.75 20.25Q17.5 20.25 17.5 18.5L17.5 10.25Q17.5 9.75 17.89 10.06L18.16 10.28Q18.75 10.75 19.39 10.36L20.61 9.64Q21.25 9.25 20.84 8.62L19.04 5.84Q18.5 5 17.55 4.7L15.22 3.97Q14.5 3.75 13.94 4.25z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
