
export function czekaj(ms) {
    return new Promise(
        (resolve) => setTimeout(resolve, ms)
    );
}
