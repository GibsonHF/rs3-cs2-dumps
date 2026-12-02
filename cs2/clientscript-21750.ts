//
function script21750(): void {
    if ((varbitplayer_27169 != 1)) {
        return;
    };
    var int0 = struct_getparam(script10405(1045), 3503);
    var int1 = struct_getparam(script10405(1009), 3503);
    var int2 = struct_getparam(script10405(1038), 3503);
    var int3 = ((MIN(IF_GETY(int1), IF_GETY(int2)) - IF_GETHEIGHT(int0)) - 12);
    if ((IF_GETWIDTH(comp(1477, 27)) <= ((552 * 2) + script19630(0)))) {  // toplevel_v2:background_colour
        IF_SETPOSITION((IF_GETWIDTH(int1) - 42), IF_GETY(int1), 2, 0, int0);
    } else {
        IF_SETPOSITION(0, (MAX(0, int3) + 15), 1, 0, int0);
    };
    return;
}