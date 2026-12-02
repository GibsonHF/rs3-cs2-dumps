//
function script8283(int0: number, int1: number): void {
    var int2 = 0;
    var int3 = 0;
    var int4 = 0;
    var int5 = 0;
    var int6 = 0;
    var int7 = 0;
    var int8 = 0;
    var int9 = 0;
    var int10 = -1;
    [int10, int2, int3, int4, int5, int6, int7, int8, int9] = script12343(int0, int1);
    if ((int10 == -1)) {
        return;
    };
    switch (int0) {
        case 34148: {
            if ((struct_getparam(script14441(), 5909) == -1)) {
                IF_SETHIDE(true, comp(1784, 4));  // toplevel_v2_parent_suboverlay_seasonal:seasonal_navigation_panel
                IF_SETHIDE(true, comp(1784, 3));  // toplevel_v2_parent_suboverlay_seasonal:seasonal_bg
                int2 = 0;
                int3 = 0;
                int4 = 742;
                int5 = 450;
            } else {
                IF_SETHIDE(false, comp(1784, 4));  // toplevel_v2_parent_suboverlay_seasonal:seasonal_navigation_panel
                IF_SETHIDE(false, comp(1784, 3));  // toplevel_v2_parent_suboverlay_seasonal:seasonal_bg
            };
            break;
        }
    };
    IF_SETPOSITION(int2, int3, int6, int7, int10);
    IF_SETSIZE(int4, int5, int8, int9, int10);
    return;
}