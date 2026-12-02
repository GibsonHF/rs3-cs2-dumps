//
function script21360(): void {
    var int6 = 0;
    var int7 = 0;
    var int8 = 24;
    var int9 = 0;
    var int10 = 0;
    var int11 = true;
    var string0 = "";
    [int6, int7] = [int3, script15646()];
    string0 = `${inttostring(int6, 10)}/${inttostring(int7, 10)}`;
    if ((CC_FINDBYCATEGORY(int0, int1, 14) == 1)) {
        int9 = (PARAWIDTH(string0, 2147483647, CC_GETFONTMETRICS()) + (4 * 2));
    };
    if (((int5 == 1) || (int4 >= 120))) {
        int8 = 40;
        int10 = 1;
        int11 = false;
    };
    if ((CC_FINDBYCATEGORY(int0, int1, 11) == 1)) {
        if ((int10 == 1)) {
            CC_SETSIZE(14746, int8, 2, 0);
        } else {
            CC_SETSIZE(int9, int8, 0, 0);
        };
    };
    if ((CC_FINDBYCATEGORY(int0, int1, 13) == 1)) {
        CC_SETPOSITION(0, 0, 1, 0);
        CC_SETSIZE(0, 20, 1, 0);
        CC_SETMAXLINES(1);
        CC_SETHIDE(int11);
    };
    if ((CC_FINDBYCATEGORY(int0, int1, 14) == 1)) {
        CC_SETTEXT(string0);
        CC_SETPOSITION(0, 0, 1, 1);
        if ((int10 == 1)) {
            CC_SETPOSITION(0, 0, 1, 2);
        };
    };
    return;
}