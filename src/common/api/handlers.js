export function getToken() {
    return sessionStorage.getItem('userToken') || '';
}