//
function script1864(int0: number): void {
    if ((int0 <= 0)) {
        stack(0);
        return;
    };
    var int2 = enum_getvalue(0, 0, 7443 as cs2enum, int0);
    if ((int1 == 1)) {
        stack(SCALE(int2, 100, 150));
        return;
    };
    stack(int2);
    return;
}