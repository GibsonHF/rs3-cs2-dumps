//
function script9058(int0: number): void {
    var int1 = comp(1854, 5);  // cheevo_tracker:mobile_highlights
    var int2 = comp(1854, 10);  // cheevo_tracker:activity_tracker_frame
    var int3 = comp(1854, 9);  // cheevo_tracker:scrollbar_layer
    var int4 = 121503752;
    var int5 = 121503751;
    var int6 = comp(1854, 6);  // cheevo_tracker:find_more_click
    var int7 = IF_GETSCROLLY(int1);
    if ((int0 == 1)) {
        int1 = 121569285;
        int2 = 121569289;
        int3 = 121569288;
        int4 = -1;
        int5 = -1;
        int6 = 121569290;
        int7 = IF_GETSCROLLY(int1);
    };
    script16559(121503758, 32);
    IF_SETHIDE(true, int6);
    IF_SETSIZE(0, 0, 1, 1, int1);
    IF_SETSCROLLSIZE(0, 0, int1);
    CC_DELETEALL(int2);
    CC_DELETEALL(int3);
    if ((int4 != -1)) {
        CC_DELETEALL(int4);
    };
    if ((int5 != -1)) {
        CC_DELETEALL(int5);
    };
    var int8 = IF_GETWIDTH(int1);
    var int9 = 5;
    if ((script8237() == 1)) {
        stack(int2);
        stack(int3);
        stack((int8 - 16));
        script21658();
        int9 = [];
        if ((int9 > IF_GETHEIGHT(int1))) {
            IF_SETSIZE(16, 0, 1, 1, int1);
            IF_SETHIDE(false, int6);
            IF_SETSCROLLSIZE(0, int9, int1);
            script7791(int6, int1);
        };
        return;
    };
    var int10 = 5;
    var int11 = 0;
    int9 = 4;
    while ((int10 > 0)) {
        stack(int6);
        stack(int3);
        stack(int9);
        stack(int8);
        stack(int0);
        stack((5 - int10));
        script21659();
        int9 = [];
        int10 = (int10 - 1);
    };
    if ((int9 > IF_GETHEIGHT(int1))) {
        IF_SETHIDE(false, int6);
        IF_SETSIZE(16, 0, 1, 1, int1);
        CC_DELETEALL(int2);
        CC_DELETEALL(int3);
        int8 = IF_GETWIDTH(int1);
        int9 = 4;
        int10 = 5;
        while ((int10 > 0)) {
            stack(int6);
            stack(int3);
            stack(int9);
            stack(int8);
            stack(int0);
            stack((5 - int10));
            script21659();
            int9 = [];
            int10 = (int10 - 1);
        };
    };
    if ((IF_GETHIDE(int6) == 0)) {
        IF_SETSCROLLSIZE(0, int9, int1);
        IF_SETSCROLLPOS(0, MIN(MAX(int7, 0), MAX(0, (IF_GETSCROLLHEIGHT(int1) - IF_GETHEIGHT(int1)))), int1);
        script7791(int6, int1);
    } else {
        IF_SETSCROLLPOS(0, MIN(MAX(int7, 0), MAX(0, (IF_GETSCROLLHEIGHT(int1) - IF_GETHEIGHT(int1)))), int1);
    };
    return;
}