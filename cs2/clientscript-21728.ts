//
function script21728(): void {
    var int4 = enum_getreverseindex(0, 0, 13319 as cs2enum, 139, 0);
    var int5 = MAX(32, MIN(48, MIN(int2, int3)));
    var int6 = int5;
    var int7 = 0;
    if ((int3 > 32)) {
        int7 = 1;
    } else {
        int6 = 24;
        if ((varbitplayer_22875 == 1)) {
            int6 = 22;
        };
    };
    if (((CC_FIND(comp(1431, 0) /*toplevel_v2_ribbon:window_build*/, int4) == 1) && (CC_FIND[1](comp(1431, 9) /*toplevel_v2_ribbon:window_click*/, int4) == 1))) {
        CC_SETSIZE(int5, int5, 0, 0);
        CC_SETPOSITION((int0 + ((int2 - int5) / 2)), (int1 + ((int3 - int5) / 2)), 0, 0);
        CC_SETHIDE(false);
        CC_SETSIZE[1](int6, int6, 0, 0);
        CC_SETPOSITION[1]((int0 + ((int2 - int6) / 2)), (int1 + ((int3 - int6) / 2)), 0, 0);
        CC_SETGRAPHIC[1](script8582(27841));
        CC_SETHIDE[1](false);
        stack(int4);
        stack(int7);
        script21729();
    };
    return;
}