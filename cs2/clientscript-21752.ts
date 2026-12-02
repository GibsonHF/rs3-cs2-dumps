//
function script21752(): void {
    if ((varbitplayer_27169 != 1)) {
        return;
    };
    var int0 = struct_getparam(script10405(1009), 3503);
    var int1 = struct_getparam(script10405(1038), 3503);
    var int2 = 84;
    var int3 = 0;
    var int4 = 0;
    var int5 = comp(-1, 65535);
    if ((IF_GETWIDTH(comp(1477, 27)) > ((552 * 2) + script19630(0)))) {  // toplevel_v2:background_colour
        int2 = (3 * (38 + 1));
        int4 = 1003;
        while ((int4 <= 1035)) {
            int5 = struct_getparam(script10405(int4), 3503);
            if ((IF_GETHIDE(int5) == false)) {
                int3 = (int3 + IF_GETHEIGHT(int5));
            };
            if ((int4 == 1003)) {
                int4 = 1032;
            } else {
                int4 = (int4 + 1);
            };
        };
        IF_SETSIZE(250, int2, 0, 0, int0);
        IF_SETSIZE(250, int2, 0, 0, int1);
        IF_SETPOSITION(-135, int3, 1, 2, int0);
        IF_SETPOSITION(135, int3, 1, 2, int1);
    } else {
        IF_SETSIZE(250, int2, 0, 0, int0);
        IF_SETSIZE(250, int2, 0, 0, int1);
        IF_SETPOSITION(0, (275 + 8), 2, 0, int0);
        IF_SETPOSITION(0, (275 + 98), 2, 0, int1);
    };
    return;
}