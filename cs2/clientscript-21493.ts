//
function script21493(): void {
    var int1 = 0;
    if ((int0 <= 4095)) {
        stack(0);
        stack(int0);
        stack(1);
        return;
    };
    var int0 = (int0 - 4096);
    int1 = (1 + (int0 / 256));
    if ((int1 > 234)) {
        stack(0);
        stack(0);
        stack(0);
        return;
    };
    stack(int1);
    stack(MODULO(int0, 256));
    stack(1);
    return;
}