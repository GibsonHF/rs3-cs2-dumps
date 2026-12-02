//
function script21659(): void {
    var int6 = script8224(int5);
    if ((int6 <= 0)) {
        stack(int2);
        return;
    };
    var int7 = script8226(int5);
    var int8 = script15324(int5);
    var string0 = script9407(int6, int7, int8);
    var int9 = (35 + 4);
    var int10 = 0;
    var int11 = 29832;
    var int12 = 29831;
    var int13 = script9534(int6);
    var int14 = 0;
    var int15 = 0;
    var int16 = 0;
    var string1 = "";
    var string2 = "";
    [string1, string2] = script9533(int6, int7, int4, int8);
    var string3 = "";
    if ((TESTBIT(int13, 1) == 1)) {
        string3 = script9536(int6, int7, int8);
        if ((STRING_LENGTH(string1) > 0)) {
            string1 = `${string1}<br>${string3}`;
        } else {
            string1 = string3;
        };
    };
    script15938(int1, int5, 0, 0, int2, 1, 0, 0, 100, 1, 0);
    CC_CLEAROPS();
    CC_SETOP(1, "Show Info");
    CC_SETOP(6, "Remove");
    script16109(int5, 1, 0, 0, 1, 1, 0, 0, 1, 1, int5, 0);
    script12591(4, 37398);
    script15937(int5, 2, 0, 0, 1, 0, 0, 40, 1, 0);
    script7918(int5, 3, 2, 0, 0, 1, 35, 35, 0, 0, -1);
    script9082(int6, int7, int8, int4);
    script9097(int6, int7, int8, int4);
    script7918(int5, 4, 0, 0, 0, 1, 35, 35, 0, 0, -1);
    script3562(int6, int7, int8, int4);
    script7918(int5, 5, 2, 2, 2, 0, 14, 14, 0, 0, int11);
    CC_SETONMOUSEOVER(callback(script5336, -2147483645, -2147483643, int12));
    CC_SETONMOUSELEAVE(callback(script5336, -2147483645, -2147483643, int11));
    CC_SETNOCLICKTHROUGH(true);
    CC_SETOP(10, "Remove");
    script10485(int5, 6, int9, 7, 0, 0, (int9 + 14), 26, 1, 0, 21334, string0);
    CC_SETTEXTALIGN(0, 1, 13);
    CC_SETMAXLINES(2);
    stack(int6);
    stack(int7);
    stack(int8);
    script21664();
    CC_GETDYNAMICLAYER();
    CC_GETDYNAMICLAYER();
    script9195(int5, 7, 4, 40, 0, 0, 8, 0, 1, 0, script10495(7));
    script9195(int5, 8, 5, 41, 0, 0, 8, 0, 1, 0, script10495(8));
    if ((TESTBIT(int13, 0) == 1)) {
        [int14, int15, int16] = script9535(int6, int7, int8);
        if ((int16 >= 0)) {
            script17601(int5, 9, 0, 40, 1, 0, 8, 5, 1, 0, 21331, "");
            script17601(int5, 10, 0, 0, 0, 1, SCALE(int16, 100, 16384), 0, 2, 1, 21332, "");
            CC_SETNOCLICKTHROUGH(false);
            script9129(int6, int7, int8);
            CC_GETDYNAMICLAYER();
            CC_GETDYNAMICLAYER();
            if (((int14 > 0) && (int15 > 0))) {
                string3 = `Progress: ${inttostring(int14, 10)}/${inttostring(int15, 10)}`;
                script10485(int5, 11, 0, 40, 1, 0, 8, 5, 1, 0, callback(script2100));
                CC_SETONMOUSEREPEAT(callback(script3876, string3, -2147483645, -2147483643));
            };
        };
    };
    var int17 = script20478(string1, (int3 - 8), 2100, 0);
    script10485(int5, 12, 0, 49, 1, 0, 8, MAX(1, int17), 1, 0, 2100, string1);
    if ((strcmp(REMOVETAGS(string1), REMOVETAGS(string2)) != 0)) {
        stack(script12292(string2));
        script21457();
        string2 = [];
        stack(21764);
        stack(string2);
        stack(-2147483645);
        stack(-2147483643);
        CC_SETONMOUSEREPEAT("sii");
    };
    script9124(int6, int7, int8, int4);
    script15937(int5, 13, 0, ((49 + 4) + int17), 1, 0, 8, (((49 + 4) + int17) + 4), 1, 1);
    CC_SETNOCLICKTHROUGH(true);
    CC_SETOP(1, "Show Info");
    stack(int0);
    stack(IF_GETPARENTLAYER(CC_GETPARENTLAYER()));
    script21532();
    switch (int6) {
        case 11: {
            stack(int17);
            stack(int7);
            stack(int5);
            stack((int3 - 8));
            script21660();
            int17 = ADD();
            break;
        }
        case 12: {
            stack(int17);
            stack(int7);
            stack(int5);
            stack((int3 - 8));
            script21661();
            int17 = ADD();
            break;
        }
        default: {
            CC_SETHIDE(true);
            break;
        }
    };
    if ((CC_FINDBYCATEGORY(int1, int5, 0) == 1)) {
        int17 = ((int17 + 49) + 4);
        CC_SETSIZE(0, int17, 1, 0);
    };
    stack(((int2 + int17) + 4));
    return;
}