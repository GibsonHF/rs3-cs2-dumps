//
function script21751(): void {
    if ((varbitplayer_27169 != 1)) {
        return;
    };
    var int0 = struct_getparam(script10405(28), 3503);
    var int1 = struct_getparam(script10405(1031), 3503);
    var int2 = 5;
    var int3 = 252;
    if ((varbitplayer_60446 == 1)) {
        int2 = (275 - 30);
        int3 = 2;
    };
    if ((IF_GETHIDE(int0) == false)) {
        int2 = MAX(int2, ((275 + 4) + IF_GETWIDTH(int0)));
    };
    IF_SETPOSITION(int2, int3, 2, 0, int1);
    return;
}