//
function script14159(): void {
    var int0 = false;
    if ((varbitplayer_40200 == 1)) {
        int0 = 1;
    };
    IF_SETHIDE(int0, comp(1923, 5));  // toplevel_v2_combat_bar_mobile:stat_globes
    var int1 = script10405(1043);
    var int2 = struct_getparam(int1, 3503);
    var int3 = 0;
    if ((CLIENTTYPE() == 8)) {
        int3 = 5;
    };
    var int4 = (5 + int3);
    if (((script5918() == 1) || (script1931() == 1))) {
        if ((varplayer_7879 == 1)) {
            int4 = (50 + int3);
        };
    };
    IF_SETPOSITION(-6, int4, 1, 2, comp(1923, 5));  // toplevel_v2_combat_bar_mobile:stat_globes
    IF_SETPOSITION(0, int3, 1, 2, int2);
    var int5 = int3;
    var int6 = 0;
    var int7 = 0;
    var int8 = 0;
    var int9 = 0;
    if ((int0 == 1)) {
        if ((IF_GETHIDE(int2) == 0)) {
            int5 = script8408(126156813);
        } else {
            int9 = 2;
            int6 = (int5 + (IF_GETHEIGHT(comp(1477, 642)) + 4));  // toplevel_v2:combat_status_window_background
            int7 = (int5 + (IF_GETHEIGHT(comp(1477, 642)) + 4));  // toplevel_v2:combat_status_window_background
            int8 = (int8 - (IF_GETWIDTH(comp(1477, 714)) + 4));  // toplevel_v2:channel_bar_window_background
        };
    } else {
        int5 = script8408(126025733);
    };
    if ((int9 == 0)) {
        int5 = (int5 - (IF_GETHEIGHT(comp(1477, 642)) + 4));  // toplevel_v2:combat_status_window_background
        int6 = ((int5 - struct_getparam(49465, 3485)) - 4);
        int7 = ((int5 - struct_getparam(40142, 3485)) - 4);
        int8 = (int8 - (IF_GETWIDTH(comp(1477, 714)) + 4));  // toplevel_v2:channel_bar_window_background
    };
    IF_SETPOSITION(IF_GETX(comp(1477, 642)), int5, 0, int9, comp(1477, 642));  // toplevel_v2:combat_status_window_background
    IF_SETPOSITION(IF_GETX(comp(1477, 638)), int5, 0, int9, comp(1477, 638));  // toplevel_v2:debuffs_window_background
    IF_SETPOSITION(0, int6, 1, int9, comp(1477, 714));  // toplevel_v2:channel_bar_window_background
    IF_SETPOSITION(int8, int7, 1, int9, comp(1477, 609));  // toplevel_v2:extra_action_button_window_background
    return;
}