//
function script14430(): void {
    if ((MODULO(CLIENTCLOCK(), 30) != 0)) {
        return;
    };
    script21741();
    var int0 = [];
    script8841(22, 0);
    IF_SETONTIMER(callback(), int0);
    varclient_8581 = 0;
    return;
}