//
function script21565(): void {
    var int1 = comp(1218, 250);  // skillguide:overview_scroll_layer
    CC_DELETEALL(int1);
    stack(int0);
    script21610();
    var int2 = [];
    if ((int2 == 0)) {
        unk11016("[proc,skillguide_setup_overview] has no overview sections!");
        return;
    };
    var int3 = -1;
    var int4 = -1;
    var int5 = 0;
    var string0 = "";
    var string1 = "";
    var int6 = -1;
    var int7 = 8;
    var int8 = 0;
    var int9 = 0;
    var int10 = 0;
    var int11 = 0;
    var int12 = IF_GETWIDTH(int1);
    var int13 = IF_GETHEIGHT(int1);
    var int14 = 0;
    var int15 = 0;
    var int16 = 0;
    var int17 = 0;
    var int18 = 0;
    var int19 = 0;
    var int20 = -1;
    var int21 = 0;
    var int22 = IF_GETSCROLLY(int1);
    if ((int12 <= 0)) {
        stack(21564);
        IF_SETONTIMER("", int1);
    } else {
        IF_SETONTIMER(callback(), int1);
    };
    int6 = (int6 + 1);
    while ((int6 < int2)) {
        stack(int0);
        stack(int6);
        script21611();
        [int3, int4, int5, string0, string1] = [];
        if ((STRING_LENGTH(string0) > 0)) {
            if ((int15 > 0)) {
                stack(int1);
                stack(int17);
                stack(0);
                stack(int12);
                stack(int15);
                stack(int16);
                script21566();
                int15 = 0;
            };
            int8 = script20478(string0, int12, 21334, 0);
            script2995(int1, IF_GETNEXTSUBID(int1), 0, int21, 0, 0, int12, int8, 0, 0, 21334, string0);
            int21 = ((int21 + int8) + int7);
            int16 = (int21 - int7);
            script2996(int1, IF_GETNEXTSUBID(int1), 0, 0, 0, 0, 0, 0, 0, 0, 4127);
            int17 = CC_GETID();
        };
        if ((int3 == 11678)) {
            if ((int4 == 50494)) {
                int18 = 0;
                int10 = (int12 - (int7 * 2));
                int11 = int7;
            } else {
                int18 = 36;
                int10 = ((int12 - (int7 * 3)) - int18);
                int11 = ((int7 * 2) + int18);
            };
        } else {
            int18 = 36;
            int10 = ((int12 - (int7 * 3)) - int18);
            int11 = ((int7 * 2) + int18);
        };
        int9 = script20478(string1, int10, 2100, 0);
        int14 = MAX(int18, int9);
        if ((int3 != 11678)) {
            script2994(int1, IF_GETNEXTSUBID(int1), int7, ((int21 + (int14 / 2)) - (int18 / 2)), int5, 0, int18, int18, 0, 0, int3);
        } else if ((int4 != 50494)) {
            script9731(int1, IF_GETNEXTSUBID(int1), int7, ((int21 + (int14 / 2)) - (int18 / 2)), int5, 0, 36, 32, 0, 0, int4, 0);
        };
        script2995(int1, IF_GETNEXTSUBID(int1), int11, int21, int5, 0, int10, int14, 0, 0, 2100, string1);
        CC_SETTEXTALIGN(0, 1, 0);
        int21 = ((int21 + int14) + (int7 * 2));
        int15 = ((int21 - int16) - int7);
    };
    stack(int1);
    stack(int17);
    stack(0);
    stack(int12);
    stack(int15);
    stack(int16);
    script21566();
    if ((int21 > int13)) {
        if ((int22 > (int21 - int13))) {
            int22 = MAX(0, (int21 - int13));
        };
        IF_SETSCROLLSIZE(0, int21, int1);
        IF_SETSCROLLPOS(0, int22, int1);
        script7791(79823101, int1);
    } else {
        IF_SETSCROLLSIZE(0, 0, int1);
        IF_SETSCROLLPOS(0, 0, int1);
        script7791(79823101, int1);
    };
    return;
}