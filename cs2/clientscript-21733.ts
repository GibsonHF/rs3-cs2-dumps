//
function script21733(): void {
    if (((IF_GETHIDE(comp(1477, 833)) == false) && (script6354(93847555) == 1))) {  // toplevel_v2:subscribe_button_window_background
        return;
    };
    if (((script15532(0) == 1) || (varbitplayer_27169 == 1))) {
        return;
    };
    if ((varclient_3467 != -1)) {
        return;
    };
    if (((int2 == -1 as cs2enum) || (int0 == comp(-1, 65535)))) {
        return;
    };
    var int4 = ENUM_GETOUTPUTCOUNT(int2);
    if ((int4 == 0)) {
        return;
    };
    var int5 = 1;
    if ((int2 == 7704 as cs2enum)) {
        int5 = 2;
        if ((script19316() == 0)) {
            int4 = (int4 - 2);
        };
        if ((varbitplayer_60441 == 1)) {
            int4 = (int4 - 6);
        };
    };
    var int6 = (int4 / int5);
    if ((MODULO(int4, int5) > 0)) {
        int6 = (int6 + 1);
    };
    var int7 = (((int6 * 32) + ((int6 - 1) * 4)) + 16);
    var int8 = (((int5 * 32) + ((int5 - 1) * 4)) + 16);
    var int9 = 0;
    var int10 = -8;
    var int11 = 2;
    var int12 = comp(1431, 1);  // toplevel_v2_ribbon:ribbon_root
    if ((int3 == 1)) {
        int12 = comp(568, 0);  // toplevel_v2_ribbon_extra:all
    };
    if ((IF_GETWIDTH(int12) < IF_GETHEIGHT(int12))) {
        int9 = 3;
    };
    if ((varbitplayer_22875 == 1)) {
        if ((int9 == 0)) {
            int7 = ((int6 * 32) + 8);
            int8 = ((32 * int5) + 8);
        } else {
            int7 = ((int6 * 32) + 8);
            int8 = ((32 * int5) + 8);
        };
        int10 = -11;
        int11 = 2;
    };
    if ((CC_FIND(int0, int1) == 1)) {
        if ((int9 == 0)) {
            int9 = script8788(int8, int7, int0, int1, int9, int10, int11);
        } else {
            int9 = script8788(int7, int8, int0, int1, int9, int11, int10);
        };
    } else {
        return;
    };
    IF_OPENSUBCLIENT(comp(1477, 834), 1432);  // toplevel_v2:subscribe_button_window_content
    script8421(93847553, 93847555, 93847554, -1, "", 21259, -1, 0, -1, 38884);
    if ((IF_FIND(comp(1432, 4)) == 1)) {  // toplevel_v2_parents_quickchildren:quickchild
        cc_setparam(3642, int2);
        cc_setparam(3643, int9);
    };
    script8153(int2, int9);
    varbitclient_50046 = int9;
    return;
}