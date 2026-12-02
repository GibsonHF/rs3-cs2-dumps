//
function script21660(): void {
    script3824(int0);
    var int3 = [];
    if ((int3 == -1)) {
        stack(0);
        return;
    };
    stack(int3);
    script21288();
    var int4 = [];
    stack(int3);
    stack(int0);
    script21289();
    var int5 = [];
    script3829(int5);
    var int6 = [];
    if ((int6 == -1)) {
        stack(0);
        return;
    };
    stack(int0);
    script21290();
    var string0 = `${inttostring(ADD(1), 10)}/${inttostring(int4, 10)}`;
    var int7 = PARAWIDTH(string0, 1000, dbrow_getfield(17467 as dbrow, 1409025, 0));
    var int8 = MAX(0, (((int2 / 2) - (int7 / 2)) - 28));
    var string1 = "";
    var string2 = "";
    script7858(int1, 14, int8, 0, 0, 0, 24, 24, 0, 0, callback(script14908));
    script12591(4, 37398);
    CC_SETOP(1, "Previous");
    stack(21663);
    stack(int3);
    stack(int0);
    stack(-1);
    stack(0);
    CC_SETONOP("iiii");
    script7858(int1, 16, int8, 0, 2, 0, 24, 24, 0, 0, callback(script14908));
    script12591(4, 37398);
    CC_SETOP(1, "Next");
    stack(21663);
    stack(int3);
    stack(int0);
    stack(1);
    stack(0);
    CC_SETONOP("iiii");
    script7918(int1, 15, int8, 0, 0, 0, 24, 24, 0, 0, 9408);
    script7918(int1, 17, int8, 0, 2, 0, 24, 24, 0, 0, 9403);
    if ((int7 <= (int2 - 56))) {
        script10485(int1, 18, 0, 0, 1, 0, int7, 24, 0, 0, 17467, string0);
        CC_SETMAXLINES(1);
        CC_SETTEXTALIGN(1, 1, 13);
    };
    stack(int5);
    script21671();
    var string3 = [];
    var int9 = MIN(26, script20478(string3, int2, 21334, 13));
    script10485(int1, 19, 0, 28, 1, 0, 0, int9, 1, 0, 21334, string3);
    CC_SETTEXTALIGN(0, 1, 13);
    CC_SETMAXLINES(2);
    var int10 = ((int9 + 28) + 4);
    stack(int5);
    script21676();
    [string1, string2] = [];
    int9 = script5348(int2, int1, 20, 0, int10, 0, 0, 0, 1, 2100, string1);
    if ((STRING_LENGTH(string2) > 0)) {
        stack(21764);
        stack(string2);
        stack(-2147483645);
        stack(-2147483643);
        CC_SETONMOUSEREPEAT("sii");
    };
    int10 = ((int10 + int9) + 4);
    int8 = 0;
    var int11 = dbrow_getfield(int6, 1613952, 0);
    var int12 = 13;
    var int13 = int5;
    if (((int11 != -1) && (DB_GETROWTABLE(int11) == 393))) {
        int12 = 12;
        int13 = dbrow_getfield(int11, 1609728, 0);
    };
    stack(int6);
    script21670();
    if (BRANCH_EQUALS(0)) {
        script10678(int6);
        if (BRANCH_EQUALS(1)) {
            script7858(int1, 21, int8, int10, 2, 0, 24, 24, 0, 0, 4476, "");
            script12591(4, 37398);
            CC_SETOP(1, "Track");
            script7918(int1, 22, (int8 + 2), (int10 + 2), 2, 0, 20, 20, 0, 0, 36875);
            int8 = (int8 + 28);
        };
        if (((script8229(int12, int13) == -1) && (script8230() == 1))) {
            script7858(int1, 23, int8, int10, 2, 0, 24, 24, 0, 0, 4476, "");
            script12591(4, 37398);
            CC_SETOP(1, "Pin Step");
            script7918(int1, 24, (int8 + 5), (int10 + 5), 2, 0, 14, 14, 0, 0, 29401);
            int8 = (int8 + 28);
        };
    };
    if ((int8 > 0)) {
        int10 = (int10 + 28);
    };
    stack((int10 + 4));
    return;
}