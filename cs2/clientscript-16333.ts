//
function script16333(int0: number): void {
    var int1 = 0;
    var int2 = 0;
    [int1, int2] = [int0, script15646()];
    if ((int2 <= 0)) {
        stack(-1);
        return;
    };
    stack(SCALE(int1, int2, 100));
    return;
}