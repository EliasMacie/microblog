export function getApelido(nome: string): string {
    const partes = nome.trim().split(/\s+/);
    return partes[partes.length - 1];
}