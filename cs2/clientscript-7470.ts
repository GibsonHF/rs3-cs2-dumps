//
function script7470(int0: number): void {
    CC_DELETEALL(int0);
    var int1 = IF_GETWIDTH(int0);
    var int2 = ENUM_GETOUTPUTCOUNT(6245 as cs2enum);
    var int3 = (int2 + ENUM_GETOUTPUTCOUNT(8842 as cs2enum));
    var int4 = (int3 + ENUM_GETOUTPUTCOUNT(14535 as cs2enum));
    var int5 = 6245 as cs2enum;
    var int6 = 0;
    var int7 = 8;
    var int8 = 5;
    var int9 = -1;
    var int10 = 1;
    var int11 = 0;
    var int12 = 36;
    var int13 = 32;
    var int14 = 44;
    if ((script6431() == 1)) {
        int12 = 44;
        int13 = 39;
        int14 = 64;
    };
    while ((int6 < int4)) {
        if ((int6 < int2)) {
            int9 = enum_getvalue(0, 33, int5, int6);
        } else if ((int6 < int3)) {
            int11 = 1;
            int9 = enum_getvalue(0, 33, 8842 as cs2enum, (int6 - int2));
        } else {
            int11 = 2;
            int9 = enum_getvalue(0, 33, 14535 as cs2enum, (int6 - int3));
        };
        CC_CREATE(int0, 5, int6);
        if ((script14437(int9, int11) == 1)) {
            CC_SETSIZE(int12, int13, 0, 0);
            CC_SETPOSITION(int7, int8, 0, 0);
            int9 = script13794(int9);
            int10 = script16585(int9);
            CC_SETOBJECT(int9, int10);
            CC_SETOP(1, "Retrieve");
            switch (OC_CATEGORY(int9)) {
                case 2739:
                case 3226:
                case 3227:
                case 3228:
                case 3229:
                case 3311:
                case 3312:
                case 3313:
                case 3314:
                case 3497:
                case 3498:
                case 3499:
                case 3500:
                case 3698:
                case 3699:
                case 3700:
                case 3701:
                case 3858:
                case 3856:
                case 3857:
                case 3859:
                case 3992:
                case 3993:
                case 3994:
                case 3995:
                case 3996:
                case 4097:
                case 4098:
                case 4099:
                case 4100:
                case 4158:
                case 4159:
                case 4155:
                case 4156:
                case 4157:
                case 4174:
                case 4175:
                case 4176:
                case 4177:
                case 4361:
                case 4362:
                case 4363:
                case 4364:
                case 4475:
                case 4610:
                case 4611:
                case 4917:
                case 5468: {
                    CC_SETOP(2, "Retrieve all outfit pieces");
                    break;
                }
            };
            CC_SETOP(10, "Examine");
            CC_SETONOP(callback(script1620, -2147483645, -2147483643, 75, 0, 10));
            CC_SETOUTLINE(1);
            CC_SETONMOUSEREPEAT(callback(script5495, int9));
            CC_SETONMOUSELEAVE(callback(script5495, -1));
            cc_setparam(7540, 0);
            cc_setparam(7541, int9);
            script14420(int9);
            int7 = (int7 + int14);
            if (((int7 + int12) >= int1)) {
                int7 = 8;
                int8 = (int8 + int14);
            };
        };
        int6 = (int6 + 1);
    };
    if (((int7 == 0) && (int8 == 0))) {
        CC_CREATE(int0, 4, IF_GETNEXTSUBID(int0));
        CC_SETSIZE(0, 0, 1, 1);
        CC_SETPOSITION(0, 0, 1, 0);
        CC_SETTEXTFONT(26 as fontmetrics);
        CC_SETTEXTALIGN(1, 1, 0);
        CC_SETCOLOUR(16777215);
        CC_SETTEXTSHADOW(true);
        CC_SETTEXT("Nothing to retrieve.");
    };
    if ((int0 == comp(1387, 39))) {  // diango_items:holiday_scrollbar
        if ((int7 > 8)) {
            int8 = (int8 + int14);
        };
        if ((int8 > IF_GETHEIGHT(comp(1387, 39)))) {  // diango_items:holiday_scrollbar
            IF_SETSCROLLSIZE(0, int8, comp(1387, 39));  // diango_items:holiday_scrollbar
            script72(90898472, 90898471, IF_GETSCROLLY(comp(1387, 39)));  // diango_items:holiday_scrollbar
        } else {
            IF_SETSCROLLSIZE(0, 0, comp(1387, 39));  // diango_items:holiday_scrollbar
            script72(90898472, 90898471, 0);
        };
    };
    return;
}