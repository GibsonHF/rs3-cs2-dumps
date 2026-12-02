//
function script9295(int0: number, int1: number): number {
    if ((((int0 == -1) || (int1 == -1)) || (int2 < 0))) {
        return 0;
    };
    if (((WORLDMAP_GETDISPLAYCOORD(dbrow_getfield(int1, 1605664, 0)) == 1) || (WORLDMAP_GETDISPLAYCOORD(dbrow_getfield(int1, 1605680, 0)) == 1))) {
        return 1;
    };
    var int4 = script7242(int0);
    if ((int2 <= int4)) {
        return 1;
    } else if (((int0 == 6387) && (int4 >= 7))) {
        return 1;
    };
    if ((int3 < 0)) {
        var int3 = script17431(int1, 2);
    };
    if ((int3 >= 1)) {
        return 1;
    };
    return 0;
}