//
function script21540(): void {
    var int3 = 0;
    var int4 = 0;
    var int5 = 0;
    var int6 = (2900 + ((int0 - 1) * 3));
    var int7 = (3000 + int0);
    var int8 = (3560 + int0);
    var string0 = "Clear Keybind";
    if ((int0 > 18)) {
        int6 = (3600 + ((int0 - 19) * 3));
        int7 = (3650 + (int0 - 18));
        int8 = (3660 + (int0 - 18));
    };
    while ((int3 < 3)) {
        int4 = int1;
        int5 = 8;
        if ((int3 == 1)) {
            int4 = (int1 + 8);
            int5 = 139;
        } else if ((int3 == 2)) {
            int4 = (int1 + 147);
        };
        CC_CREATE(comp(365, 20), 5, (int6 + int3));  // settings:set_value
        CC_SETPOSITION(int4, int2, 0, 0);
        CC_SETSIZE(int5, 24, 0, 0);
        CC_SETTILING(true);
        int3 = (int3 + 1);
    };
    script2995(23920660, int7, int1, int2, 0, 0, 155, 24, 0, 0, callback(script2100));
    CC_SETTEXTALIGN(1, 1, 0);
    CC_SETOP(1, "Change keybind");
    stack(21546);
    stack(int0);
    CC_SETONOP("i");
    stack(21542);
    stack(int0);
    stack(0);
    CC_SETONMOUSEOVER("ii");
    stack(21542);
    stack(int0);
    stack(6);
    CC_SETONMOUSELEAVE("ii");
    stack(21541);
    stack(int0);
    stack(3814);
    stack(1);
    CC_SETONVARTRANSMIT("iY");
    CC_CREATE(comp(365, 20), 5, int8);  // settings:set_value
    CC_SETPOSITION((int1 + 137), (int2 + 4), 0, 0);
    CC_SETSIZE(16, 16, 0, 0);
    CC_SETGRAPHIC(18695 as graphic);
    CC_SETOP(1, "Clear Keybind");
    stack(21545);
    stack(int0);
    CC_SETONOP("i");
    stack(21542);
    stack(int0);
    stack(0);
    CC_SETONMOUSEOVER("ii");
    CC_SETONMOUSEREPEAT(callback(script8799, string0, -2147483645, -2147483643));
    CC_SETONMOUSELEAVE(callback(script8805));
    stack(int0);
    stack(6);
    script21544();
    return;
}