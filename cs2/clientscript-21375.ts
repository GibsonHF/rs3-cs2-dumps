//
function script21375(): void {
    if ((int2 == 7847)) {
        return;
    };
    stack(int2);
    script19644();
    var int5 = [];
    var int6 = -1 as graphic;
    var int7 = -1 as graphic;
    var int8 = script6428(int4, 2);
    if ((int4 == 2)) {
        if ((int0 == int3)) {
            var int4 = 4;
        };
        if ((int5 == 1)) {
            if ((int1 == 1)) {
                int6 = 11518 as graphic;
                int7 = 1771 as graphic;
            } else {
                int6 = 11517 as graphic;
                int7 = 522 as graphic;
            };
        };
    };
    stack(int2);
    script19645();
    var int9 = [];
    var int10 = -1 as graphic;
    var int11 = -1 as graphic;
    var int12 = -1 as graphic;
    var int13 = -1 as graphic;
    var int14 = -1 as graphic;
    if ((int9 != -1)) {
        switch (int4) {
            case 3: {
                int10 = 11522 as graphic;
                int11 = int10;
                int12 = int10;
                if ((int5 == 1)) {
                    int13 = 521 as graphic;
                };
                break;
            }
            case 1: {
                int10 = 11523 as graphic;
                int11 = 11524 as graphic;
                int12 = int10;
                if ((int5 == 1)) {
                    int13 = 521 as graphic;
                };
                break;
            }
            case 2:
            case 4: {
                int10 = 11519 as graphic;
                int11 = 11520 as graphic;
                int12 = 11521 as graphic;
                if ((int5 == 1)) {
                    int13 = int6;
                    int14 = 521 as graphic;
                };
                break;
            }
        };
    } else {
        switch (int4) {
            case 3: {
                int10 = 10800 as graphic;
                int11 = int10;
                int12 = int10;
                if ((int5 == 1)) {
                    int13 = 521 as graphic;
                };
                break;
            }
            case 1: {
                int10 = 10895 as graphic;
                int11 = 11514 as graphic;
                int12 = int10;
                if ((int5 == 1)) {
                    int13 = 521 as graphic;
                };
                break;
            }
            case 2: {
                int10 = 2243 as graphic;
                int11 = 3092 as graphic;
                int12 = 10799 as graphic;
                if ((int5 == 1)) {
                    int13 = int7;
                };
                break;
            }
            case 4: {
                int10 = 11515 as graphic;
                int11 = 11516 as graphic;
                int12 = 10799 as graphic;
                if ((int5 == 1)) {
                    int13 = int7;
                };
                break;
            }
        };
    };
    CC_SETGRAPHIC(int10);
    CC_SETONMOUSEOVER(callback(script5336, -2147483645, -2147483643, int11));
    CC_SETONMOUSELEAVE(callback(script5336, -2147483645, -2147483643, int10));
    CC_SETONCLICK(callback(script5336, -2147483645, -2147483643, int12));
    CC_SETONRELEASE(callback(script5336, -2147483645, -2147483643, int10));
    if ((CC_FINDBYCATEGORY(CC_GETPARENTLAYER(), int0, 9) == 1)) {
        CC_SETGRAPHIC(int13);
    };
    if ((CC_FINDBYCATEGORY(CC_GETPARENTLAYER(), int0, 10) == 1)) {
        CC_SETGRAPHIC(int14);
    };
    return;
}