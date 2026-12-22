// Números con coma decimal, como se escriben en español
export const num = (v: number, decimales = 0) => v.toFixed(decimales).replace(".", ",");
