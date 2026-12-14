//
function script20815(int0: number): string {
    if ((script6431() == 0)) {
        return;
    };
    if ((IF_FIND(comp(276, 16)) == 0)) {  // toplevel_v2_mobile:settings_mobile
        return;
    };
    var int0 = (IF_GETWIDTH(comp(276, 16)) + 8);  // toplevel_v2_mobile:settings_mobile
    var int1 = 0;
    var int2 = struct_getparam(script10405(1050), 3503);
    var int3 = struct_getparam(script10405(1050), 3505);
    IF_SETPOSITION(int0, int1, 2, 0, int2);
    if (((IF_GETHIDE(int2) == false) && (IF_HASSUB(int3) == 1))) {
        int1 = (int1 + (IF_GETHEIGHT(int2) + 8));
    };
    int2 = struct_getparam(script10405(1021), 3503);
    int3 = struct_getparam(script10405(1021), 3505);
    IF_SETPOSITION(int0, int1, 2, 0, int2);
    if (((IF_GETHIDE(int2) == false) && (IF_HASSUB(int3) == 1))) {
        int1 = (int1 + (IF_GETHEIGHT(int2) + 8));
    };
    int2 = struct_getparam(script10405(1031), 3503);
    IF_SETPOSITION(int0, int1, 2, 0, int2);
    return;
}