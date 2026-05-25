// arrayUtils.ts

// <T> infere o tipo do array recebido, retornando um array do mesmo tipo
export const unique = <T>(arr: T[]): T[] => [...new Set(arr)];

// <K extends keyof T> obriga que a string 'key' seja uma chave válida do objeto <T>
export const groupBy = <T, K extends keyof T>(arr: T[], key: K): Record<string, T[]> => {
  return arr.reduce((acc, obj) => {
    // Converte o valor da chave para string, o padrão para chaves de objetos
    const groupKey = String(obj[key]);
    
    (acc[groupKey] = acc[groupKey] || []).push(obj);
    return acc;
  }, {} as Record<string, T[]>);
};

// <T extends Record<K, number>> garante que o valor da chave escolhida seja um número
export const sumBy = <T extends Record<K, number>, K extends keyof T>(arr: T[], key: K): number => {
  return arr.reduce((total, obj) => total + (obj[key] ?? 0), 0);
};