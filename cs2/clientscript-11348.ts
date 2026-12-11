//
function script11348(): void {
    var int0 = comp(1503, 16);  // combatv2_legacy_side:sp_attack_button
    var int1 = IF_GETPARENTLAYER(int0);
    if ((int1 == comp(-1, 65535))) {
        return;
    };
    var int2 = IF_GETWIDTH(int1);
    var int3 = IF_GETHEIGHT(int1);
    var int4 = 52;
    var int5 = 10;
    var int6 = 0;
    var int7 = comp(1503, 52);  // combatv2_legacy_side:auto_retaliate
    var int8 = IF_GETWIDTH(int7);
    var int9 = IF_GETHEIGHT(int7);
    var int10 = 98500621;
    var int11 = IF_GETHEIGHT(comp(1503, 62));
    var int12 = IF_GETWIDTH(comp(1503, 63));
    var int13 = IF_GETHEIGHT(comp(1503, 63));
    var int14 = 1;
    var int15 = 98500616;
    var int16 = 98500638;
    var int17 = comp(1503, 40);  // combatv2_legacy_side:button1
    var int18 = 98500609;
    var int19 = IF_GETWIDTH(int17);
    var int20 = IF_GETHEIGHT(int17);
    var int21 = 1;
    var int22 = IF_GETWIDTH(int0);
    var int23 = IF_GETHEIGHT(int0);
    var int24 = INV_GETOBJ(94 as inv, 3);
    var int25 = 2;
    var int26 = varclient_5833;
    if ((((int24 != -1 as obj) && (int26 != 1)) && (varbitplayer_27169 == 0))) {
        if ((((item_getparam(int24, 2826) == 1) || (item_getparam(int24, 2827) == 1)) || (item_getparam(int24, 8898) == 1))) {
            int25 = 1;
        };
    };
    var int27 = ((int4 + (int20 * int25)) + int23);
    if ((int26 == 1)) {
        IF_SETHIDE(false, comp(1503, 30));  // combatv2_legacy_side:barbassault_buttons
        IF_SETHIDE(true, comp(1503, 8));  // combatv2_legacy_side:buttons
        if ((int27 <= int3)) {
            if (((int19 * 2) <= int2)) {
                IF_SETHIDE(false, comp(1503, 0));  // combatv2_legacy_side:barbassault_buttons_big
                IF_SETHIDE(true, comp(1503, 4));  // combatv2_legacy_side:barbassault_buttons_tiny
            } else {
                IF_SETHIDE(true, comp(1503, 0));  // combatv2_legacy_side:barbassault_buttons_big
                IF_SETHIDE(false, comp(1503, 4));  // combatv2_legacy_side:barbassault_buttons_tiny
                int20 = IF_GETHEIGHT(int18);
                int19 = IF_GETWIDTH(int18);
                int4 = 36;
                int27 = ((int4 + (int20 * int25)) + int23);
            };
        } else {
            IF_SETHIDE(true, comp(1503, 0));  // combatv2_legacy_side:barbassault_buttons_big
            IF_SETHIDE(false, comp(1503, 4));  // combatv2_legacy_side:barbassault_buttons_tiny
            int20 = IF_GETHEIGHT(int18);
            int19 = IF_GETWIDTH(int18);
            int4 = 36;
            int27 = ((int4 + (int20 * int25)) + int23);
        };
    } else {
        IF_SETHIDE(true, comp(1503, 30));  // combatv2_legacy_side:barbassault_buttons
    };
    if (((int27 <= int3) && ((int19 * 2) <= int2))) {
        int21 = 0;
        int6 = MIN(MIN(((int3 - int27) / 3), (int2 - (int19 * 2))), int5);
        int27 = ((int27 + int9) + (int5 * 4));
        if (((int27 <= int3) && (int8 <= int2))) {
            int14 = 0;
            int6 = 10;
        };
    };
    int21 = 0;
    int14 = 0;
    int4 = (int4 + int6);
    if (((int21 == 0) || (int26 == 1))) {
        IF_SETPOSITION(0, int4, 1, 0, int15);
        IF_SETSIZE(((int19 * 2) + int6), ((int20 * int25) + (int6 * (int25 - 1))), 0, 0, int15);
        IF_SETPOSITION(0, int4, 1, 0, int16);
        IF_SETSIZE(((int19 * 2) + int6), ((int20 * 2) + int6), 0, 0, int16);
        int4 = ((int4 + IF_GETHEIGHT(int15)) + int6);
        IF_SETSIZE(IF_GETWIDTH(int15), int23, 0, 0, int0);
    } else {
        IF_SETSIZE(MIN(int2, int8), int23, 0, 0, int0);
    };
    if ((int14 == 0)) {
        IF_SETPOSITION(0, int4, 1, 0, int7);
        int4 = ((int4 + int9) + int6);
    };
    if ((script1931() == 1)) {
        IF_SETPOSITION(0, int4, 1, 0, int10);
        IF_SETSIZE(((int12 * 2) + int6), ((int11 + int6) + int13), 0, 0, int10);
        IF_SETPOSITION(0, (int11 + int6), 0, 0, comp(1503, 63));
        IF_SETPOSITION(0, (int11 + int6), 2, 0, comp(1503, 67));
        int4 = ((int4 + IF_GETHEIGHT(int10)) + int6);
    };
    IF_SETPOSITION(0, int4, 1, 0, int0);
    stack(script2244());
    IF_SETHIDE(int14, int7);
    if ((int26 == 1)) {
        IF_SETHIDE(true, int15);
    } else {
        IF_SETHIDE(int21, int15);
    };
    script11347(98500629, 98500634);
    script9872(98500623);
    return;
}