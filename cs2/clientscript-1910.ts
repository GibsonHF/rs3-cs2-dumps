//
function script1910(): void {
    stack(int0);
    stack(int1);
    script1862();
    var int2 = [];
    var int3 = 0;
    if (((OC_WEARPOS(int0) > 0) && (OC_WEARPOS2(int0) > 0))) {
        int3 = 1;
        if (((int1 == 2) && (item_getparam(int0, 2832) == 1))) {
            int3 = 0;
        };
    };
    stack(int2);
    script1864(int3);
    return;
}