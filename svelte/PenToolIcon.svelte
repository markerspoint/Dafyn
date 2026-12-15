<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.59 3.56L17.29 10.03Q18 11 17.53 12.1L16.14 15.33Q15.75 16.25 14.75 16.25L9.25 16.25Q8.25 16.25 7.86 15.33L6.47 12.1Q6 11 6.71 10.03L11.41 3.56Q12 2.75 12.59 3.56z'/><path d='M12 3.5v5.75'/><circle cx='12' cy='11' r='1.5'/><rect x='8' y='18.5' width='8' height='3' rx='1.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3v6' stroke-width='1.6'/><circle cx='12' cy='11' r='1.5' fill='black' stroke-width='1.4'/><path d='M2 17.5h20' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.59 3.56L17.29 10.03Q18 11 17.53 12.1L16.14 15.33Q15.75 16.25 14.75 16.25L9.25 16.25Q8.25 16.25 7.86 15.33L6.47 12.1Q6 11 6.71 10.03L11.41 3.56Q12 2.75 12.59 3.56z'/><rect x='8' y='18.5' width='8' height='3' rx='1.5'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12.59 3.56L17.29 10.03Q18 11 17.53 12.1L16.14 15.33Q15.75 16.25 14.75 16.25L9.25 16.25Q8.25 16.25 7.86 15.33L6.47 12.1Q6 11 6.71 10.03L11.41 3.56Q12 2.75 12.59 3.56z'/><rect x='8' y='18.5' width='8' height='3' rx='1.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.59 3.56L17.29 10.03Q18 11 17.53 12.1L16.14 15.33Q15.75 16.25 14.75 16.25L9.25 16.25Q8.25 16.25 7.86 15.33L6.47 12.1Q6 11 6.71 10.03L11.41 3.56Q12 2.75 12.59 3.56z'/><path d='M12 3.5v5.75'/><circle cx='12' cy='11' r='1.5'/><rect x='8' y='18.5' width='8' height='3' rx='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
