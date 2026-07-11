export function decodeJwt(token) {
  try {
    if (!token) return null;

    const partes = token.split('.');
    const payload = partes[1];

    if (!payload) return null;

    const datos = JSON.parse(atob(payload));

    return datos;
  } catch (e) {
    console.error('no se pudo decodificar el token', e);
    return null;
  }
}
