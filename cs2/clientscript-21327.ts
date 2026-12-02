//
function script21327(): void {
    if ((int0 == -1)) {
        return;
    };
    var int1 = dbrow_getfield(int0, 1609760, 0);
    if ((int1 != -1 as graphic)) {
        CC_SETGRAPHIC(int1);
        return;
    };
    var int2 = dbrow_getfield(int0, 1609808, 0);
    if ((int2 != -1)) {
        int1 = enum_getvalue(0, 23, 8548 as cs2enum, int2);
    };
    CC_SETGRAPHIC(int1);
    return;
}