//
function script21509(): void {
    var int7 = int2;
    if ((int7 > 18)) {
        int7 = 18;
    };
    var int8 = (10 + (int7 * 18));
    var int9 = (int6 - (int8 - 10));
    if ((int9 < 120)) {
        int9 = 120;
    };
    var int10 = 18;
    var int11 = 0;
    var int12 = 0;
    var int13 = 0;
    if ((int2 > 18)) {
        var string0 = strconcat(string0, " | deep");
    };
    stack(int0);
    stack(int1);
    stack(int7);
    stack(int5);
    stack(int10);
    script21495();
    stack(int1);
    stack(0);
    script21494();
    [int11, int12, int13] = [];
    if ((int13 == 0)) {
        stack((int5 + int10));
        return;
    };
    IF_CREATECHILD(4, int11, int12, int0);
    CC_SETPOSITION(int8, int5, 0, 0);
    CC_SETSIZE(int9, int10, 0, 0);
    CC_SETTEXTFONT(26 as fontmetrics);
    stack(int3);
    stack(int4);
    script21515();
    CC_SETCOLOUR();
    CC_SETTEXTSHADOW(true);
    CC_SETMAXLINES(1);
    CC_SETTEXT(string0);
    stack(string0);
    stack(int9);
    script21499();
    if (BRANCH_EQUALS(1)) {
        CC_SETONMOUSEREPEAT(callback(script8799, string0, -2147483645, -2147483643));
    };
    stack((int5 + int10));
    return;
}