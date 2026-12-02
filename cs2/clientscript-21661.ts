//
function script21661(): void {
    stack(int0);
    script21287();
    var int3 = [];
    stack(int0);
    script21285();
    var int4 = [];
    if (((int3 <= 1) || (int4 == -1))) {
        stack(0);
        return;
    };
    script3829(int4);
    var int5 = [];
    if ((int5 == -1)) {
        stack(0);
        return;
    };
    stack(int0);
    script21286();
    var string0 = `${inttostring(ADD(1), 10)}/${inttostring(int3, 10)}`;
    var int6 = PARAWIDTH(string0, 1000, dbrow_getfield(17467 as dbrow, 1409025, 0));
    var int7 = MAX(0, (((int2 / 2) - (int6 / 2)) - 28));
    var string1 = "";
    var string2 = "";
    script7858(int1, 26, int7, 0, 0, 0, 24, 24, 0, 0, callback(script14908));
    script12591(4, 37398);
    CC_SETOP(1, "Previous");
    stack(21662);
    stack(int0);
    stack(-1);
    stack(0);
    CC_SETONOP("iii");
    script7858(int1, 28, int7, 0, 2, 0, 24, 24, 0, 0, callback(script14908));
    script12591(4, 37398);
    CC_SETOP(1, "Next");
    stack(21662);
    stack(int0);
    stack(1);
    stack(0);
    CC_SETONOP("iii");
    script7918(int1, 27, int7, 0, 0, 0, 24, 24, 0, 0, 9408);
    script7918(int1, 29, int7, 0, 2, 0, 24, 24, 0, 0, 9403);
    if ((int6 <= (int2 - 56))) {
        script10485(int1, 30, -1, 0, 1, 0, int6, 24, 0, 0, 17467, string0);
        CC_SETMAXLINES(1);
        CC_SETTEXTALIGN(1, 1, 13);
    };
    stack(int4);
    script21671();
    var string3 = [];
    var int8 = MIN(26, script20478(string3, int2, 21334, 13));
    script10485(int1, 31, 0, 28, 1, 0, 0, int8, 1, 0, 21334, string3);
    CC_SETTEXTALIGN(0, 1, 13);
    CC_SETMAXLINES(2);
    var int9 = ((int8 + 28) + 4);
    stack(int4);
    script21676();
    [string1, string2] = [];
    int8 = script5348(int2, int1, 32, 0, int9, 0, 0, 0, 1, 2100, string1);
    int9 = ((int9 + int8) + 4);
    if ((STRING_LENGTH(string2) > 0)) {
        stack(21764);
        stack(string2);
        stack(-2147483645);
        stack(-2147483643);
        CC_SETONMOUSEREPEAT("sii");
    };
    int7 = 0;
    stack(int5);
    script21670();
    if (BRANCH_EQUALS(0)) {
        script10678(int5);
        if (BRANCH_EQUALS(1)) {
            script7858(int1, 33, int7, int9, 2, 0, 24, 24, 0, 0, 4476, "");
            script12591(4, 37398);
            CC_SETOP(1, "Track");
            script7918(int1, 34, (int7 + 2), (int9 + 2), 2, 0, 20, 20, 0, 0, 36875);
            int7 = (int7 + 28);
        };
        if (((script8229(13, int4) == -1) && (script8230() == 1))) {
            script7858(int1, 35, int7, int9, 2, 0, 24, 24, 0, 0, 4476, "");
            script12591(4, 37398);
            CC_SETOP(1, "Pin Step");
            script7918(int1, 36, (int7 + 5), (int9 + 5), 2, 0, 14, 14, 0, 0, 29401);
            int7 = (int7 + 28);
        };
    };
    if ((int7 > 0)) {
        int9 = (int9 + 28);
    };
    stack((int9 + 4));
    return;
}