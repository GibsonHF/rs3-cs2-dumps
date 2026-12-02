//
function script9131(int0: number, int1: number, int2: number, int3: number, int4: number): void {
    var int5 = UI_GETCATEGORY(int1);
    var int6 = UI_GETDYNID(int1);
    var int7 = 0;
    var int8 = 0;
    var int9 = 0;
    [int7, int8, int9] = script9535(int2, int3, int4);
    if ((int9 < 0)) {
        if ((CC_FINDBYCATEGORY(int0, int5, int6) == 1)) {
            CC_SETHIDE(true);
        };
        if ((CC_FINDBYCATEGORY(int0, int5, (int6 - 1)) == 1)) {
            CC_SETHIDE(true);
        };
        return;
    };
    var string0 = "";
    if ((CC_FINDBYCATEGORY(int0, int5, int6) == 1)) {
        CC_SETSIZE(SCALE(int9, 100, 16384), 0, 2, 1);
        CC_SETHIDE(false);
    };
    if ((CC_FINDBYCATEGORY(int0, int5, (int6 - 1)) == 1)) {
        CC_SETHIDE(false);
        if (((int7 > 0) && (int8 > 0))) {
            string0 = `Progress: ${inttostring(int7, 10)}/${inttostring(int8, 10)}`;
            CC_SETONMOUSEREPEAT(callback(script8799, string0, -2147483645, -2147483643));
        };
    };
    return;
}