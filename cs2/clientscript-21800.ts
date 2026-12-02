//
function script21800(): void {
    var int1 = -1;
    var int2 = -1;
    var string0 = "";
    var int3 = -1;
    switch (int0) {
        case 440: {
            int1 = 2351;
            break;
        }
        case 453: {
            int1 = 2353;
            break;
        }
        case 44820: {
            int1 = 2361;
            break;
        }
        default: {
            int1 = enum_getvalue(33, 33, 9335, int0);
            break;
        }
    };
    if ((int1 == -1)) {
        if (((varplayer_8331 == 1482 as dbrow) || (varplayer_8331 == 21485 as dbrow))) {
            int2 = enum_getvalue(33, 74, 2530, int0);
        } else if (((varplayer_8331 == 1489 as dbrow) || (varplayer_8331 == 21487 as dbrow))) {
            int2 = enum_getvalue(33, 74, 2531, int0);
        };
        if ((((int2 != -1) && (int2 != 1483)) && (int2 != 1484))) {
            [string0, int3] = dbrow_getfield(int2, 458752, 0);
            if ((int3 != -1)) {
                int1 = enum_getvalue(0, 33, int3, 0);
            };
        };
    };
    if ((int1 == -1)) {
        stack(1);
        return;
    };
    var int4 = script7105(int1);
    stack(int4);
    return;
}