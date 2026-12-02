//
function script9832(int0: number, string0: string): void {
    var int1 = -1 as obj;
    var int2 = IF_GETWIDTH(int0);
    var string1 = LOWERCASE(string0);
    var int3 = ENUM_GETOUTPUTCOUNT(6245 as cs2enum);
    var int4 = (int3 + ENUM_GETOUTPUTCOUNT(8842 as cs2enum));
    var int5 = (int4 + ENUM_GETOUTPUTCOUNT(14535 as cs2enum));
    var int6 = 6245 as cs2enum;
    var int7 = 0;
    var int8 = 8;
    var int9 = 5;
    var int10 = 0;
    var int11 = 44;
    var int12 = 0;
    var int13 = 36;
    if ((script6431() == 1)) {
        int13 = 44;
        int11 = 64;
    };
    if ((varclient_6684 == true)) {
        int9 = 20;
    };
    while ((int7 < int5)) {
        if ((CC_FIND(int0, int7) == 1)) {
            if ((int7 < int3)) {
                int1 = enum_getvalue(0, 33, int6, int7);
            } else if ((int7 < int4)) {
                int10 = 1;
                int1 = enum_getvalue(0, 33, 8842 as cs2enum, (int7 - int3));
            } else {
                int10 = 2;
                int1 = enum_getvalue(0, 33, 14535 as cs2enum, (int7 - int4));
            };
            if ((script14437(int1, int10) == 1)) {
                if ((STRING_INDEXOF_STRING(LOWERCASE(OC_NAME(script13794(int1))), string1, 0) > -1)) {
                    int12 = (int12 + 1);
                    CC_SETPOSITION(int8, int9, 0, 0);
                    CC_SETHIDE(false);
                    int8 = (int8 + int11);
                    if (((int8 + int13) >= int2)) {
                        int8 = 8;
                        int9 = (int9 + int11);
                    };
                } else {
                    CC_SETPOSITION(0, 0, 0, 0);
                    CC_SETHIDE(true);
                };
            } else {
                CC_SETPOSITION(0, 0, 0, 0);
                CC_SETHIDE(true);
            };
        };
        int7 = (int7 + 1);
    };
    if ((int8 > 8)) {
        int9 = (int9 + int11);
    };
    var int14 = 0;
    if ((varclient_6684 == true)) {
        int14 = IF_GETY(comp(517, 202));  // bank:diango_inv
        if ((int12 > 0)) {
            if ((int14 == 0)) {
                int14 = (int14 + 5);
            };
            script9328(1, int14, "Search Results: Diango");
            script15434(int12);
        } else if ((int12 == 0)) {
            if ((int14 == 0)) {
                IF_SETHIDE(false, comp(517, 198));  // bank:message_nomatches
            };
            script10186(1, 1);
        };
        script13828((int14 + int9));
        return;
    };
    if ((int9 > IF_GETHEIGHT(comp(1387, 39)))) {  // diango_items:holiday_scrollbar
        IF_SETSCROLLSIZE(0, int9, comp(1387, 39));  // diango_items:holiday_scrollbar
        script72(90898472, 90898471, IF_GETSCROLLY(comp(1387, 39)));  // diango_items:holiday_scrollbar
    } else {
        IF_SETSCROLLSIZE(0, 0, comp(1387, 39));  // diango_items:holiday_scrollbar
        script72(90898472, 90898471, 0);
    };
    return;
}