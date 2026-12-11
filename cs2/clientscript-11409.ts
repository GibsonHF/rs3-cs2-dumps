//
function script11409(int0: number): void {
    var int1 = INV_SIZE(773 as inv);
    var int2 = 0;
    var int3 = 0;
    IF_SETSIZE(0, 0, 1, 1, comp(1622, 2));  // toplevel_v2_loot:scrolling_layer
    IF_SETSIZE(16, 0, 0, 1, comp(1622, 1));  // toplevel_v2_loot:scrollbar_layer
    IF_SETHIDE(false, comp(1622, 4));  // toplevel_v2_loot:slot_layer
    stack(int0);
    script21471();
    var int4 = -1;
    var int5 = -1;
    int4 = IF_GETWIDTH(comp(1622, 2));  // toplevel_v2_loot:scrolling_layer
    int5 = IF_GETHEIGHT(comp(1622, 2));  // toplevel_v2_loot:scrolling_layer
    var int6 = 40;
    var int7 = 36;
    var int8 = (int6 - 4);
    var int9 = (int7 - 4);
    var int10 = 2;
    var int11 = 2;
    var int12 = 2;
    var int13 = 2;
    var int14 = 2;
    var int15 = 2;
    var int16 = 2;
    if ((script6431() == 1)) {
        int6 = 48;
        int7 = 44;
        int8 = (int6 - 4);
        int9 = (int7 - 4);
        int13 = 2;
    };
    var int17 = (int8 + int12);
    var int18 = ((int9 + 2) + int13);
    var int19 = (int5 - (int10 + int11));
    if ((varbitplayer_27169 == 1)) {
        int10 = MIN(15, ((int5 - ((int1 / 4) * int18)) / 2));
        int14 = MAX(int14, ((int4 - (5 * (int17 + int12))) / 2));
        int16 = int14;
        int15 = int14;
    };
    var int20 = 0;
    var int21 = 0;
    var int22 = 0;
    [int22, int20, int21] = script9856((int4 - int16), int17, (int14 + int15), int12);
    int22 = MIN(int22, int1);
    var int23 = (int1 / int22);
    int23 = MAX(int23, 1);
    if ((MODULO(int1, int22) > 0)) {
        int23 = (int23 + 1);
    };
    int23 = MAX(1, int23);
    if (((int23 * int18) > int19)) {
        int2 = 1;
        IF_SETSIZE(16, 0, 1, 1, comp(1622, 2));  // toplevel_v2_loot:scrolling_layer
        IF_SETPOSITION(0, 0, 2, 0, comp(1622, 1));  // toplevel_v2_loot:scrollbar_layer
        IF_SETSIZE(16, 0, 0, 1, comp(1622, 1));  // toplevel_v2_loot:scrollbar_layer
        int4 = IF_GETWIDTH(comp(1622, 2));  // toplevel_v2_loot:scrolling_layer
        int5 = IF_GETHEIGHT(comp(1622, 2));  // toplevel_v2_loot:scrolling_layer
        [int22, int20, int21] = script9856((int4 - int16), int17, (int14 + int15), int12);
    };
    int22 = MIN(int22, int1);
    int23 = (int1 / int22);
    int23 = MAX(int23, 1);
    if ((MODULO(int1, int22) > 0)) {
        int23 = (int23 + 1);
    };
    int23 = MAX(1, int23);
    var int24 = (((int22 * int17) + int14) + int16);
    var int25 = ((int23 * int18) + (int10 + int11));
    int3 = MAX(IF_GETHEIGHT(comp(1622, 2)), (int25 - int5));  // toplevel_v2_loot:scrolling_layer
    IF_SETSCROLLSIZE(0, int3, comp(1622, 2));  // toplevel_v2_loot:scrolling_layer
    var int26 = 0;
    var int27 = 0;
    var int28 = -1;
    var int29 = 0;
    var int30 = (varclient_1031 - 1);
    define_array(int22);
    var int31 = 0;
    while ((int31 < int22)) {
        pop_array(int31, script9857(int20, int14, int21, int31));
        int31 = (int31 + 1);
    };
    while ((int26 < int1)) {
        if (((CC_FIND[1](comp(1622, 4) /*toplevel_v2_loot:slot_layer*/, int26) == 1) && (CC_FIND(comp(1622, 5) /*toplevel_v2_loot:item_layer*/, int26) == 1))) {
            int28 = INV_GETOBJ(773 as inv, int26);
            int29 = INV_GETNUM(773 as inv, int26);
            CC_SETPOSITION[1]((push_array(MODULO(int26, int22)) - 1), ((((int26 / int22) * int18) + int10) - 1), 0, 0);
            if ((CC_FIND[1](comp(1622, 6), int26) == 1)) {  // toplevel_v2_loot:highlight_layer
                CC_SETPOSITION[1]((push_array(MODULO(int26, int22)) - 1), ((((int26 / int22) * int18) + int10) - 1), 0, 0);
            };
            CC_SETPOSITION((push_array(MODULO(int26, int22)) + 3), ((((int26 / int22) * int18) + 1) + int10), 0, 0);
            if ((int28 != -1)) {
                script11410(int28, int29);
            } else {
                script9230(-1, 0);
            };
        };
        int26 = (int26 + 1);
    };
    var int32 = ((((int23 * int18) + int10) + int11) - int13);
    int32 = MAX(IF_GETHEIGHT(comp(1622, 2)), int32);  // toplevel_v2_loot:scrolling_layer
    CC_DELETEALL(comp(1622, 1));  // toplevel_v2_loot:scrollbar_layer
    IF_SETSCROLLSIZE(0, int32, comp(1622, 2));  // toplevel_v2_loot:scrolling_layer
    if ((int32 > IF_GETHEIGHT(comp(1622, 2)))) {  // toplevel_v2_loot:scrolling_layer
        script7791(106299393, 106299394);
    };
    return;
}