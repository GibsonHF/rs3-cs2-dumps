//
function script9949(int0: number, int1: number): void {
    if ((script6431() == 1)) {
        return;
    };
    var int2 = script10405(18);
    var int3 = script10405(1019);
    var int4 = script10405(1003);
    var int5 = script10405(1032);
    var int6 = script10405(1033);
    var int7 = script10405(1034);
    var int8 = script10405(1035);
    var int0 = (IF_GETHEIGHT(comp(1477, 28)) - int0);  // toplevel_v2:viewport
    var int9 = 0;
    var int10 = 0;
    var int11 = 0;
    var int12 = 0;
    var int13 = 0;
    int9 = IF_GETHEIGHT(struct_getparam(int4, 3503));
    if (((script20655() == 1) || (varbitplayer_27168 == 1))) {
        int10 = 0;
        int11 = 0;
        int12 = 0;
        int13 = 0;
    } else {
        if ((varbitplayer_29138 > 0)) {
            int10 = IF_GETHEIGHT(struct_getparam(int5, 3503));
        };
        if ((varbitplayer_29139 > 0)) {
            int11 = IF_GETHEIGHT(struct_getparam(int6, 3503));
        };
        if ((varbitplayer_29140 > 0)) {
            int12 = IF_GETHEIGHT(struct_getparam(int7, 3503));
        };
        if ((varbitplayer_29141 > 0)) {
            int13 = IF_GETHEIGHT(struct_getparam(int8, 3503));
        };
    };
    if ((varbitplayer_20187 == 1)) {
        int0 = MAX(int0, (((IF_GETHEIGHT(struct_getparam(int3, 3503)) + int9) + int10) + int11));
    } else {
        int0 = MAX(int0, ((((int9 + int10) + int11) + int12) + int13));
    };
    IF_SETSIZE(552, int0, 0, 1, struct_getparam(int2, 3503));
    int0 = IF_GETHEIGHT(struct_getparam(int2, 3503));
    var int14 = 2;
    int14 = script8503(8978518, 0, int14);
    script8504(18, int14);
    script8390(18);
    if ((int1 == 1)) {
        IF_SETSIZE(0, 24, 1, 1, comp(137, 3));  // chatdefault:quickchat
        script8491(18);
    };
    var int15 = IF_GETWIDTH(comp(1477, 27));  // toplevel_v2:background_colour
    if ((int15 <= ((552 * 2) + script19630(0)))) {
        IF_SETPOSITION(0, ((((int0 + int10) + int11) + int12) + int13), 0, 2, struct_getparam(int4, 3503));
        IF_SETPOSITION(0, (((int0 + int11) + int12) + int13), 0, 2, struct_getparam(int5, 3503));
        IF_SETPOSITION(0, ((int0 + int12) + int13), 0, 2, struct_getparam(int6, 3503));
        IF_SETPOSITION(0, (int0 + int13), 0, 2, struct_getparam(int7, 3503));
        IF_SETPOSITION(0, int0, 0, 2, struct_getparam(int8, 3503));
    };
    script21752();
    script21750();
    if ((varbitplayer_20187 == 1)) {
        if ((int15 > ((552 * 2) + script19630(0)))) {
            IF_SETPOSITION(0, int0, 0, 2, struct_getparam(int3, 3503));
        } else {
            IF_SETPOSITION(0, (((((int0 + int9) + int10) + int11) + int12) + int13), 0, 2, struct_getparam(int3, 3503));
        };
        IF_SETSIZE(552, 103, 0, 0, struct_getparam(int3, 3503));
        IF_SETHIDE(false, struct_getparam(int3, 3503));
    };
    return;
}