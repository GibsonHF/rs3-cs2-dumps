//
function script21508(): void {
    var int8 = int3;
    if ((int8 > 18)) {
        int8 = 18;
    };
    var int9 = (10 + (int8 * 18));
    var int10 = (int7 - (int9 - 10));
    if ((int10 < 120)) {
        int10 = 120;
    };
    var int11 = 18;
    var int12 = 0;
    var int13 = 0;
    var int14 = 0;
    var int15 = 0;
    if ((int3 == 0)) {
        int11 = 22;
        var int6 = (int6 + 5);
    };
    var string0 = "";
    var string1 = "";
    var string2 = "";
    stack(int4);
    script21514();
    var string3 = [];
    var string4 = string2;
    if ((int2 == -1)) {
        stack(int6);
        return;
    };
    int12 = quest_getparam(int2, 1345);
    if ((int3 == 0)) {
        stack(int12);
        stack(int6);
        script21497();
    };
    string0 = enum_getvalue(0, 36, 6009, int12);
    if ((strcmp(string0, "") == 0)) {
        string0 = `quest_id_${inttostring(int12, 10)}`;
    };
    string1 = script2103(int2);
    string2 = `${string1} (${string0})`;
    string4 = string2;
    if ((strcmp(string3, "") != 0)) {
        string4 = `${string3} ${string4}`;
    };
    if ((int3 > 18)) {
        string4 = strconcat(string4, " | deep");
    };
    stack(int0);
    stack(int1);
    stack(int8);
    stack(int6);
    stack(int11);
    script21495();
    stack(int1);
    stack(0);
    script21494();
    [int13, int14, int15] = [];
    if ((int15 == 0)) {
        stack((int6 + int11));
        return;
    };
    IF_CREATECHILD(4, int13, int14, int0);
    CC_SETPOSITION(int9, int6, 0, 0);
    CC_SETSIZE(int10, int11, 0, 0);
    CC_SETTEXTFONT(26 as fontmetrics);
    stack(int4);
    stack(int5);
    script21515();
    CC_SETCOLOUR();
    CC_SETTEXTSHADOW(true);
    CC_SETMAXLINES(1);
    CC_SETTEXT(string4);
    CC_SETOP(1, "Jump to quest");
    stack(21488);
    stack(int12);
    CC_SETONCLICK("i");
    stack(string4);
    stack(int10);
    script21499();
    if (BRANCH_EQUALS(1)) {
        CC_SETONMOUSEREPEAT(callback(script8799, string4, -2147483645, -2147483643));
    };
    stack((int6 + int11));
    return;
}