//
function script1911(): void {
    stack(int0);
    stack(int1);
    script1862();
    var int2 = [];
    if ((int2 <= 0)) {
        stack(0);
        return;
    };
    stack(int0);
    stack(int1);
    script1910();
    var int3 = [];
    var int4 = MAX(4, item_getparam(int0, 14));
    stack(int0);
    stack(int1);
    stack(int4);
    script1867();
    var int5 = [];
    var int6 = 2650;
    if (((OC_WEARPOS(int0) > 0) && (OC_WEARPOS2(int0) > 0))) {
        if (((int1 != 2) || (item_getparam(int0, 2832) != 1))) {
            int6 = 3975;
        };
    };
    var int7 = ((int5 - SCALE(((int4 - 4) * (int6 * int2)), 100, 1)) - int3);
    stack((int3 + int7));
    return;
}