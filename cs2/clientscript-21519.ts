//
function script21519(): void {
    var int2 = 0;
    var int3 = ENUM_GETOUTPUTCOUNT(375 as cs2enum);
    while ((int2 < int3)) {
        CC_LIST_ADDENTRY(int2, TOSTRING_LOCALISED(enum_getvalue(0, 0, 375 as cs2enum, int2), 1), -1);
        if ((int2 == int1)) {
            CC_LIST_SETISSELECTED(int2, 1, 0);
        };
        int2 = (int2 + 1);
    };
    CC_SETENABLED(script12585(int0));
    return;
}