//
function script2585(int0: number, int1: number, int2: number, int3: number): void {
    if ((int2 != 1)) {
        return;
    };
    var int4 = 2531 as cs2enum;
    if (((varplayer_8331 == 1482 as dbrow) || (varplayer_8331 == 21485 as dbrow))) {
        int4 = 2530 as cs2enum;
    };
    var int5 = 0;
    var int6 = -1 as obj;
    var int7 = -1 as dbrow;
    if ((CC_FIND(int0, int1) == 1)) {
        int6 = cc_getparam(7811);
        if ((int6 != -1 as obj)) {
            if ((varplayer_8331 == 21487 as dbrow)) {
                if ((int6 == 2349 as obj)) {
                    int7 = 21486 as dbrow;
                } else {
                    int7 = enum_getvalue(33, 74, int4, int6);
                };
            } else {
                int7 = enum_getvalue(33, 74, int4, int6);
            };
            if ((int7 == -1 as dbrow)) {
                script2591(-1, int6, -1);
            } else if ((int3 != 4)) {
                script2584(int7, 2424909, 2424918, 2424919, 2424920, 2424929, 2424930, 2424931, 2424940, 2424941, 2424942, 2424951, 2424952, 2424953, 2424962, 2424963, 4, 1);
                script2591(int7, script2543(int6, varplayer_8333), -1);
            };
        };
    };
    return;
}