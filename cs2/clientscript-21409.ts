//
function script21409(): void {
    var int0 = comp(870, 6);  // trh56_dragon_pendant_metalic_abilities:ability_name1
    var int1 = -1 as dbrow;
    var int2 = 0;
    var int3 = IF_GETWIDTH(int0);
    var int4 = IF_GETHEIGHT(int0);
    var int5 = 0;
    var int6 = 0;
    if ((CC_FIND(int0, 0) == 1)) {
        int1 = cc_getparam(2530);
        int5 = cc_getparam(8059);
        int6 = cc_getparam(8060);
    };
    if ((((int1 == -1 as dbrow) || (int3 <= 64)) || (int4 <= 160))) {
        return;
    };
    if (((int5 == int3) && (int6 == int4))) {
        return;
    };
    int2 = script7231(dbrow_getfield(int1, 1605632, 0), int1);
    stack(int1);
    stack(int2);
    script21407();
    return;
}