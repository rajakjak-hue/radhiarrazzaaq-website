const escapeHtml = (text: string) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Escapes text and wraps [bracketed placeholders] in <mark class="ph"> so they stand out. Use with set:html. */
export const markPlaceholders = (text: string) =>
  escapeHtml(text).replace(/\[[^\]]+\]/g, (placeholder) => `<mark class="ph">${placeholder}</mark>`);

/** Same for already-rendered HTML (Markdown bodies): only text between tags is touched. */
export const markHtmlPlaceholders = (html: string) =>
  html.replace(/>([^<>]+)</g, (_, text: string) => `>${text.replace(/\[[^\]]+\]/g, (placeholder) => `<mark class="ph">${placeholder}</mark>`)}<`);
