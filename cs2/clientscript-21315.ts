//
function script21315(): void {
    var int7 = 0;
    var int8 = ENUM_GETOUTPUTCOUNT(int3);
    var int9 = -1 as graphic;
    var int10 = 0;
    if ((CC_FINDBYCATEGORY(int0, int1, 1) == 0)) {
        script15947(int0, int1, 0, 0, int2, 0, 0, 0, 13, 1, 0, 17514, string0);
        script8020(int0, int1, 1, 0, (int2 + 17), 0, 0, 0, 24, 1, 0, 4487);
        stack(21310);
        stack(-2147483643);
        stack(-2147483647);
        stack(-2147483646);
        CC_SETONDROPDOWNSELECT("iii");
        CC_LIST_ADDENTRY(0, "All", -1);
        while ((int7 < int8)) {
            int10 = enum_getvalue(0, 0, int3, int7);
            if ((int5 != -1 as cs2enum)) {
                int9 = enum_getvalue(0, 23, int5, int10);
            };
            CC_LIST_ADDENTRY(int10, enum_getvalue(0, 36, int4, int10), int9);
            int7 = (int7 + 1);
        };
    };
    if (((CC_FINDBYCATEGORY(int0, int1, 1) == 1) && (unk11052(int6) == 1))) {
        CC_LIST_CLEARSELECTION();
        CC_LIST_SETISSELECTED(int6, 1, 0);
    };
    stack((int2 + 49));
    return;
}