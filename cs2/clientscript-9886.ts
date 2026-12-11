//
function script9886(int0: number): void {
    var int1 = -1;
    var int2 = comp(-1, 65535);
    var int3 = -1;
    var int4 = -1;
    [int1, int2, int3, int4] = script12594(int0);
    if (((int0 == 0) && (IF_HASSUBOVERLAY(int2, 1622 as overlayinterface) == 1))) {
        script11409(106299395);
        return;
    };
    var int5 = -1;
    var int6 = -1;
    var int7 = -1;
    var int8 = -1;
    var int9 = -1;
    var int10 = -1;
    var int11 = -1;
    var int12 = -1;
    [int5, int6, int7, int8, int9] = script16548(int0);
    if ((int0 == 0)) {
        script21692();
        [int10, int11, int12] = [];
    };
    var int13 = 32;
    var int14 = 4;
    var int15 = 4;
    var int16 = 24;
    var int17 = 18;
    var int18 = 207;
    if ((script6431() == 1)) {
        int14 = 8;
        int13 = 42;
        int16 = 32;
        int17 = 22;
        int18 = 209;
    };
    IF_SETSIZE(0, int13, 1, 0, int3);
    IF_SETONVARTRANSMIT(callback(), int3);
    int15 = script16549(int5, int16, int14, int15, 0);
    if ((int5 != -1)) {
        IF_SETOP(1, "Open", comp(1678, 14));  // droplog:open_parent_button_click
        IF_SETONOP(callback(script11857, 3), comp(1678, 14));  // droplog:open_parent_button_click
        stack(109969422);
        stack("Open drop log");
        script21693();
    };
    int15 = script16549(int6, int16, int14, int15, 0);
    int15 = script16549(int7, int16, int14, 4, 2);
    if ((int6 != -1)) {
        IF_SETOP(1, "Loot", comp(1678, 15));
        stack(109969423);
        stack("Open nearby loot");
        script21693();
        stack(0);
        stack(0);
        script21701();
        stack(21700);
        stack(0);
        stack(1);
        IF_SETONMOUSEOVER("ii", 109969418);
        stack(21700);
        stack(0);
        stack(0);
        IF_SETONMOUSELEAVE("ii", 109969418);
    };
    if ((int7 != -1)) {
        IF_SETOP(1, "Reset", comp(1678, 16));
    };
    if ((int0 == 0)) {
        stack(109969424);
        stack("Reset drop log");
        script21693();
    };
    if ((int8 != -1)) {
        IF_SETHIDE(true, int8);
    };
    if ((int9 != -1)) {
        IF_SETHIDE(true, int9);
    };
    if ((int10 != -1)) {
        IF_SETHIDE(true, int10);
    };
    var int19 = (IF_GETHEIGHT(int1) - IF_GETHEIGHT(int3));
    CC_DELETEALL(int2);
    var int20 = (18 + 5);
    var int21 = -1;
    var int22 = (100 - INV_FREESPACE(787 as inv));
    IF_SETHIDE(true, int4);
    IF_SETSCROLLSIZE(0, 0, int2);
    IF_SETSCROLLPOS(0, 0, int2);
    var int23 = ((int22 * (int17 + 0)) + 25);
    if ((int23 > IF_GETHEIGHT(int2))) {
        IF_SETSCROLLSIZE(0, int23, int2);
        IF_SETSIZE(IF_GETWIDTH(int4), int19, 0, 0, int4);
        script7791(int4, int2);
        IF_SETHIDE(false, int4);
        IF_SETSIZE(IF_GETWIDTH(int4), int19, 1, 0, int2);
    } else {
        IF_SETSIZE(0, int19, 1, 0, int2);
    };
    CC_CREATE(int2, 3, IF_GETNEXTSUBID(int2));
    CC_SETFILL(1);
    CC_SETPOSITION(0, 0, 1, 0);
    CC_SETSIZE(0, 18, 1, 0);
    script10010(28680);
    if ((int0 == 0)) {
        script12591(6, 32401);
    };
    var int24 = PARAWIDTH("888W", 1000, int18);
    var int25 = 0;
    var int26 = varbitplayer_28120;
    if ((int26 == 1)) {
        int25 = PARAWIDTH("2,088,888,888", 1000, int18);
        if ((IF_GETWIDTH(int2) < ((((int25 + 5) + 5) + 5) + PARAWIDTH("...", 1000, int18)))) {
            int26 = 0;
        } else {
            int24 = int25;
        };
    };
    CC_CREATE(int2, 4, IF_GETNEXTSUBID(int2));
    CC_SETTEXTFONT(int18);
    CC_SETSIZE((15 + int24), 18, 1, 0);
    CC_SETPOSITION(5, 0, 0, 0);
    CC_SETTEXTALIGN(0, 1, 0);
    CC_SETCOLOUR(script10495(3));
    CC_SETTEXTSHADOW(true);
    CC_SETONVARTRANSMIT(callback(script8429, -2147483645, -2147483643, 5091, 1));
    script11909(int2, CC_GETID());
    CC_CREATE(int2, 4, IF_GETNEXTSUBID(int2));
    CC_SETSIZE(int24, 18, 0, 0);
    CC_SETTEXTFONT(int18);
    if ((int26 == 1)) {
        CC_SETTEXT("Quantity");
    } else {
        CC_SETTEXT("Qty");
    };
    if ((CC_GETWIDTH() < PARAWIDTH(CC_GETTEXT(), 1000, CC_GETFONTMETRICS()))) {
        CC_SETONMOUSEREPEAT(callback(script3876, CC_GETTEXT(), -2147483645, -2147483643));
        CC_SETTEXT(script3930(CC_GETTEXT(), CC_GETWIDTH(), 1, CC_GETFONTMETRICS()));
    };
    CC_SETPOSITION(5, 0, 2, 0);
    var int27 = CC_GETX();
    CC_SETTEXTALIGN(0, 1, 0);
    CC_SETCOLOUR(script10495(3));
    CC_SETTEXTSHADOW(true);
    var int28 = 0;
    var string0 = "";
    while ((int22 >= 0)) {
        int21 = INV_GETOBJ(787 as inv, int22);
        if ((int21 != -1)) {
            script14400(int2, 0, int17, 0, int20, 1, int22);
            CC_SETTRANS(128);
            script9885(int2, script3930(`${script500(script3709(int22))}${OC_NAME(int21)}`, MAX(0, (int27 - 10)), 1, int18), 5, int20, MAX(0, (int27 - 10)), int17);
            if ((strcmp(OC_NAME(int21), CC_GETTEXT()) != 0)) {
                CC_SETONMOUSEREPEAT(callback(script3876, OC_NAME(int21), -2147483645, -2147483643));
            };
            int28 = INV_GETNUM(787 as inv, int22);
            if ((int26 == 1)) {
                string0 = `${script500(script3709(int22))}${TOSTRING_LOCALISED(int28, 1)}`;
            } else {
                string0 = `${script500(script3709(int22))}${script11478(int28)}`;
            };
            script9885(int2, string0, int27, int20, int24, int17);
            int20 = ((int20 + int17) + 0);
        };
        int22 = (int22 - 1);
    };
    return;
}