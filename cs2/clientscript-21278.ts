//
function script21278(): void {
    var int1 = enum_getvalue(0, 73, 12251 as cs2enum, int0);
    var int2 = -1;
    var int3 = -1;
    if ((int1 == -1 as struct)) {
        stack(0);
        return;
    };
    [int2, int3] = script6300(int1);
    if ((int2 < 0)) {
        stack(0);
        return;
    };
    stack(script6(int2));
    return;
}