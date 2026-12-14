const escape = (text) =>
    String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

let counter = 0;

/** A mask name of its own for each icon on the page. */
export const nextId = () => 'dafyn-s' + ++counter;

export { escape };
