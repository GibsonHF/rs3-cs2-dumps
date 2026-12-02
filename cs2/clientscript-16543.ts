//
function script16543(int0: number): void {
    var int1 = script7799(int0, 2228236);
    var int2 = script7799(int0, 2228229);
    var int3 = script7799(int0, 2228238);
    var int4 = script7799(int0, 2228240);
    var int5 = 0;
    var int6 = 0;
    var int7 = 0;
    var int8 = 0;
    var int9 = 0;
    var string0 = "";
    var int10 = 207 as fontmetrics;
    IF_SETSIZE(24, 8, 1, 1, int2);
    var int11 = (IF_GETWIDTH(int1) - 4);
    if ((varbitplayer_38842 == 1)) {
        int7 = 40;
    };
    if ((CC_FINDBYCATEGORY(int1, 0, 2) == 1)) {
        int10 = CC_GETFONTMETRICS();
    };
    while ((int6 < 30)) {
        string0 = script2452(int6);
        if ((strcmp(string0, "") != 0)) {
            int8 = MAX(int7, script15891(string0, int11, int10, 0));
            int8 = (int8 + 4);
            if ((CC_FINDBYCATEGORY(int1, int6, 0) == 1)) {
                CC_SETPOSITION(0, int5, 0, 0);
                CC_SETSIZE(0, int8, 1, 0);
                int5 = (int5 + (int8 + 4));
                int9 = (int9 + 1);
            };
        };
        int6 = (int6 + 1);
    };
    if ((int5 < IF_GETHEIGHT(int1))) {
        if ((int9 > 0)) {
            if ((CC_FINDBYCATEGORY(int1, (int9 - 1), 0) == 1)) {
                IF_SETSIZE(CC_GETWIDTH(), (IF_GETHEIGHT(int1) - (CC_GETY() + CC_GETHEIGHT())), 0, 0, int3);
                IF_SETPOSITION(CC_GETX(), (CC_GETY() + CC_GETHEIGHT()), 0, 0, int3);
                IF_SETHIDE(false, int3);
            };
        } else {
            IF_SETHIDE(true, int3);
        };
    } else {
        IF_SETHIDE(true, int3);
    };
    script6944(int0, int5);
    script16559(int4, 11);
    return;
}