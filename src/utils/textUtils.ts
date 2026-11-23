export const inputText = (text: string): string => {
  return text
    .replace(/^\s+/g, '')  // Strips leading spaces
    .replace(/ +/g, ' ');  // Collapses multiple inner spaces into one
};

export const removeAllSpaces = (text: string): string => {
    return text.replace(/\s+/g, '');
};
