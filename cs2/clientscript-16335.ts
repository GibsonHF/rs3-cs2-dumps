//
function script16335(int0: number): number {
    var int1 = 0;
    var int2 = 0;
    [int1, int2] = [int0, script15646()];
    if ((int2 <= 0)) {
        stack(-1);
        stack(-1);
        return -1;
    };
    stack(int1);
    stack(int2);
    return SCALE(int1, int2, 100);
}