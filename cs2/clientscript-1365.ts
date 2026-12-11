//
function script1365(int0: number): void {
    var int1 = comp(1594, 96);  // rewardshop:item_description
    var int2 = 104464481;
    var string0 = script17844(varplayer_5148, 3);
    var string1 = script17844(varplayer_5148, 4);
    IF_SETHIDE(false, comp(1594, 33));  // rewardshop:information_panel
    IF_SETTEXT(script13337(int0), comp(1594, 79));  // rewardshop:item_name
    IF_SETTEXT(struct_getparam(int0, 4858), int1);
    IF_SETTEXT(`Cost: ${script12658(varplayer_5148, int0, script9095(int0, script13501(int0)), struct_getparam(int0, 5878), 1, 0)}`, int2);
    var int3 = 0;
    var int4 = 0;
    [int3, int4] = script19888(int0, int0);
    script19890(varplayer_5148, -1, int0, -1, -1, int3, int4, 0, 0, 1);
    var int5 = 104464456;
    var int6 = 104464475;
    var int7 = 104464474;
    var int8 = 104464465;
    var int9 = 104464472;
    var int10 = 104464471;
    var int11 = 104464470;
    var int12 = 104464473;
    var int13 = 104464479;
    var int14 = 104464478;
    var int15 = 104464477;
    var int16 = 104464476;
    var int17 = 104464464;
    var int18 = 104464482;
    var int19 = -1;
    var int20 = -1;
    var int21 = -1;
    var int22 = struct_getparam(int0, 4851);
    var int23 = 0;
    [int19, int20, int23] = script326(int0);
    var int24 = -1;
    if ((int22 != -1)) {
        int24 = item_getparam(int22, 9254);
    };
    if ((int19 != -1)) {
        int24 = struct_getparam(int19, 9254);
    };
    if ((script6431() == 1)) {
        IF_SETSIZE(300, 208, 0, 0, int5);
    } else {
        IF_SETSIZE(300, 400, 0, 0, int5);
    };
    IF_SETSIZE(280, 234, 0, 0, int8);
    IF_SETHIDE(false, int8);
    IF_SETHIDE(true, int9);
    IF_SETHIDE(true, int10);
    IF_SETHIDE(true, int11);
    IF_SETHIDE(true, int12);
    IF_SETHIDE(true, int13);
    IF_SETHIDE(true, int14);
    IF_SETHIDE(true, int15);
    IF_SETHIDE(true, int16);
    IF_SETMODEL(-1 as model, int9);
    IF_SETMODEL(-1 as model, int10);
    CC_DELETEALL(int11);
    var int25 = IF_GETHEIGHT(int8);
    var int26 = struct_getparam(int0, 9252);
    if ((struct_getparam(int0, 9346) == 1)) {
        int26 = enum_getvalue(0, 26, int26, GENDER());
    };
    script9525(int6, 3, -1);
    switch (int23) {
        case 2: {
            script17960(int19, int22, int26, int6, int7, int9, int8, int6, int24);
            break;
        }
        case 5: {
            int21 = script17962(int20);
            script17958(int19, int21, script17961(int21, int19), int6, int7, int10, int8, int6, 50, int24);
            break;
        }
        case 4: {
            script17956(int19, int6, int7, int11, int8, int6, 50, int24);
            break;
        }
        case 7: {
            stack(int6);
            stack(int7);
            script616(int12, int8, struct_getparam(int0, 9457), int24, struct_getparam(int0, 4267), struct_getparam(int0, 9426), struct_getparam(int0, 2526));
            break;
        }
        default: {
            IF_SETHIDE(true, int8);
            IF_SETSIZE(0, 0, 0, 0, int8);
            IF_SETSIZE(300, 208, 0, 0, int5);
            IF_SETHIDE(false, int16);
            if ((int23 == 3)) {
                IF_SETHIDE(false, int13);
                IF_SETSIZE(32, 40, 1, 0, int16);
                IF_SETTEXT(script4693(struct_getparam(int19, 2543), GENDER()), int13);
            } else if ((struct_getparam(int0, 4852) != -1)) {
                IF_SETHIDE(false, int14);
                IF_SETSIZE(40, 40, 0, 0, int16);
                IF_SETGRAPHIC(struct_getparam(int0, 4852), int14);
            } else {
                IF_SETHIDE(false, int15);
                IF_SETSIZE(40, 40, 0, 0, int16);
                IF_SETOBJECT(script14453(int0, int22), struct_getparam(int0, 4448), int15);
            };
            int25 = IF_GETHEIGHT(int16);
            break;
        }
    };
    var int27 = script7593(IF_GETTEXT(int1), IF_GETWIDTH(int1), IF_GETFONTMETRICS(int1), 0);
    var int28 = 28;
    if ((int27 > int28)) {
        int28 = int27;
    };
    IF_SETSIZE(0, int28, 1, 0, int1);
    var int29 = script7593(IF_GETTEXT(int2), IF_GETWIDTH(int2), IF_GETFONTMETRICS(int2), 0);
    var int30 = 16;
    if ((int29 > int30)) {
        int30 = int29;
    };
    IF_SETSIZE(0, int30, 1, 0, int2);
    IF_SETPOSITION(0, (IF_GETHEIGHT(int2) + 2), 2, 2, int1);
    var int31 = (((int25 + int27) + int29) + (8 * 2));
    CC_DELETEALL(int18);
    IF_SETSCROLLSIZE(0, 0, int17);
    IF_SETSCROLLPOS(0, 0, int17);
    if ((int31 > IF_GETHEIGHT(int17))) {
        IF_SETSCROLLSIZE(0, int31, int17);
        script7791(int18, int17);
    };
    return;
}