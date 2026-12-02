//
function script21665(): void {
    var int6 = UI_GETCATEGORY(int1);
    var int7 = -1;
    var int8 = -1;
    var int9 = 0;
    switch (int2) {
        case 11: {
            script3824(int3);
            int8 = [];
            if ((int8 == -1)) {
                return;
            };
            stack(int8);
            stack(int3);
            script21289();
            int9 = [];
            int7 = 20;
            break;
        }
        case 12: {
            stack(int3);
            script21285();
            int9 = [];
            int7 = 32;
            break;
        }
        default: {
            return;
        }
    };
    script3829(int9);
    var int10 = [];
    if ((int10 == -1)) {
        return;
    };
    var string0 = "";
    var string1 = "";
    stack(int9);
    script21676();
    [string0, string1] = [];
    if ((CC_FINDBYCATEGORY(int0, int6, int7) == 1)) {
        if ((script15891(string0, CC_GETWIDTH(), CC_GETFONTMETRICS(), 0) != CC_GETHEIGHT())) {
            script9058(int5);
        } else {
            CC_SETTEXT(string0);
            if ((STRING_LENGTH(string1) > 0)) {
                stack(script12292(string1));
                script21457();
                string1 = [];
                stack(21764);
                stack(string1);
                stack(-2147483645);
                stack(-2147483643);
                CC_SETONMOUSEREPEAT("sii");
            };
        };
    };
    return;
}