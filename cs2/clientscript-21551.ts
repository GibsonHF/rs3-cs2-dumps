//
function script21551(): void {
    var int4 = 1;
    var int5 = ((3200 + ((int0 - 1) * 14)) + int1);
    var int6 = -1;
    var int7 = comp(-1, 65535);
    if ((CC_FIND(comp(365, 20), int5) == 1)) {  // settings:set_value
        CC_SETOBJECT(-1 as obj, -1);
        CC_SETGRAPHIC(-1 as graphic);
        if ((int3 != -1 as obj)) {
            CC_SETOBJECT(int3, -1);
        } else {
            CC_SETGRAPHIC(int2);
        };
    };
    while ((int4 <= 8)) {
        switch (int4) {
            case 1: {
                int6 = 1430;
                break;
            }
            case 2: {
                int6 = 1670;
                break;
            }
            case 3: {
                int6 = 1671;
                break;
            }
            case 4: {
                int6 = 1672;
                break;
            }
            case 5: {
                int6 = 1673;
                break;
            }
            case 6: {
                int6 = 1924;
                break;
            }
            case 7: {
                int6 = 1925;
                break;
            }
            case 8: {
                int6 = 1436;
                break;
            }
        };
        if ((script11802(int6) == int0)) {
            int7 = script7974(int6, int1);
            if ((IF_FIND(int7) == 1)) {
                CC_SETOBJECT(-1 as obj, -1);
                CC_SETGRAPHIC(-1 as graphic);
                if ((int3 != -1 as obj)) {
                    CC_SETOBJECT(int3, -1);
                    CC_SETSIZE(36, 32, 0, 0);
                    CC_SETPOSITION(3, 0, 1, 1);
                } else if ((int2 != -1 as graphic)) {
                    CC_SETGRAPHIC(int2);
                    CC_SETSIZE(30, 30, 0, 0);
                    CC_SETPOSITION(0, 0, 1, 1);
                };
            };
        };
        int4 = (int4 + 1);
    };
    return;
}