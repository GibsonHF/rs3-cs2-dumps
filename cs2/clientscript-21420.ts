//
function script21420(): void {
    script10092(int0);
    var string0 = [];
    stack(int0);
    script19645();
    var int7 = [];
    var int8 = dbrow_getfield(int0, 1613936, 0);
    var int9 = -1;
    var int10 = -1;
    var int11 = 1;
    var int12 = MIN(128, MAX(1, (int5 - 12)));
    var int13 = 21;
    var int14 = 0;
    var int15 = 0;
    var int16 = 0;
    if ((int5 < 150)) {
        int13 = 28;
    };
    int14 = MAX(16, MIN(22, ((int6 - int13) - 38)));
    int15 = MAX(16, MIN(56, ((int6 - int13) - 36)));
    int16 = ((int13 + 2) + ((((int6 - int13) - 32) - int15) / 2));
    if (((int8 == -1) && (int7 != -1))) {
        int8 = dbrow_getfield(int7, 1609856, 0);
    };
    script10676(int0);
    [int9, int10] = [];
    if ((int8 == -1)) {
        int8 = 15245;
        int11 = 0;
    };
    stack(0);
    stack(int2);
    var int2 = (int2 + 1);
    script15937(int3, int4, 0, 0, int5, int6, 0, 0);
    stack(0);
    stack(int2);
    int2 = (int2 + 1);
    script7918(1, (int13 + 1), 0, 0, (int5 - 2), ((int6 - int13) - 2), 0, 0, int8);
    CC_GETDYNAMICLAYER();
    stack(0);
    stack(int2);
    int2 = (int2 + 1);
    script10033(1, 1, 0, 0, (int5 - 2), int13, 0, 0, -1);
    CC_SETCOLOUR(3157031);
    CC_SETFILL(1);
    CC_GETDYNAMICLAYER();
    stack(0);
    stack(int2);
    int2 = (int2 + 1);
    script10033(0, 0, 0, 0, 0, 0, 1, 1, -1);
    CC_SETCOLOUR(9138491);
    CC_SETFILL(0);
    CC_GETDYNAMICLAYER();
    stack(0);
    stack(int2);
    int2 = (int2 + 1);
    script20481(0, 1, 1, 0, 12, int13, 1, 0, 2100, string0, 15777401, 1, 1);
    script16926(16356, 1, 12, 12);
    CC_SETMAXLINES(1);
    CC_SETONMOUSEREPEAT(callback(script8799, string0, -2147483645, -2147483643));
    CC_GETDYNAMICLAYER();
    if ((int11 == 0)) {
        stack(0);
        stack(int2);
        int2 = (int2 + 1);
        script7918(0, int16, 1, 0, int15, int15, 0, 0, int9);
        if ((int10 != -1)) {
            CC_SETOBJECT_HIGHRES(int10);
        };
        CC_GETDYNAMICLAYER();
    } else {
        stack(0);
        stack(int2);
        int2 = (int2 + 1);
        script7918(5, (int13 + 5), 0, 0, int14, int14, 0, 0, 2243);
        CC_GETDYNAMICLAYER();
        stack(0);
        stack(int2);
        int2 = (int2 + 1);
        script7918(9, (int13 + 9), 0, 0, (int14 - 8), (int14 - 8), 0, 0, int9);
        if ((int10 != -1)) {
            CC_SETOBJECT_HIGHRES(int10);
        };
        CC_GETDYNAMICLAYER();
    };
    stack(0);
    stack(int2);
    int2 = (int2 + 1);
    script7858(0, 6, 1, 2, int12, 24, 0, 0, 4479, "Show in Journey");
    CC_SETOP(1, "Select");
    stack(int0);
    script21331();
    if (BRANCH_EQUALS(1)) {
        CC_SETOPBASE(`<col=F8D56B>${string0}`);
    } else {
        CC_SETOPBASE(`<col=B8D1D1>${string0}`);
    };
    CC_SETTEXTFONT(207 as fontmetrics);
    stack(21421);
    stack(int1);
    CC_SETONOP("i");
    stack(int2);
    return;
}