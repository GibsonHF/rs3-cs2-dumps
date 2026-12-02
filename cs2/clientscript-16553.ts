//
function script16553(int0: number, int1: number, int2: number, int3: number, int4: number): void {
    if ((((int4 != 1) || (int2 == -1)) || (int3 == -1))) {
        return;
    };
    var int5 = 0;
    var int6 = 0;
    if (((IF_GETHIDE(comp(1477, 833) /*toplevel_v2:subscribe_button_window_background*/) == false) && (IF_HASSUBOVERLAY(comp(1477, 834) /*toplevel_v2:subscribe_button_window_content*/, 977 as overlayinterface) == 1))) {
        script2256(96797505);
        return;
    };
    script16566(int2);
    [int5, int6] = script16557(int2, int3, 1);
    script16569(977);
    script13536(int5, int6, int0, int1, 1, 0, 0, 40, 40);
    return;
}