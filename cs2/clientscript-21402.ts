//
function script21402(): void {
    var int4 = dbrow_getfield(int1, 1609824, 0);
    var int5 = 330;
    switch (int2) {
        case 0: {
            int5 = 330;
            break;
        }
        case 1: {
            int5 = 480;
            break;
        }
        case 2: {
            int5 = 630;
            break;
        }
    };
    var int6 = SCALE(int5, 3, 4);
    var int7 = 0;
    if (((int3 == 1) && (CC_FIND(int0, 0) == 1))) {
        while ((int7 < int4)) {
            if ((CC_FIND(int0, int7) == 1)) {
                CC_SETPOSITION((int7 * int6), 0, 0, 0);
                CC_SETSIZE(int6, int5, 0, 0);
            };
            int7 = (int7 + 1);
        };
        return;
    };
    CC_DELETEALL(int0);
    var int8 = DB_GETFIELDCOUNT(int1, 1609856);
    var int9 = -1;
    while ((int7 < int4)) {
        if ((int8 <= 0)) {
            int9 = 15245;
        } else if ((int8 >= int7)) {
            int9 = dbrow_getfield(int1, 1609856, int7);
        } else if (((int7 + 1) == int4)) {
            int9 = dbrow_getfield(int1, 1609856, MAX(0, (int8 - 1)));
        } else {
            int9 = dbrow_getfield(int1, 1609856, MAX(0, (int8 - 2)));
        };
        script2994(int0, int7, (int7 * int6), 0, 0, 0, int6, int5, 0, 0, int9);
        CC_SETCOLOUR(7829367);
        int7 = (int7 + 1);
    };
    return;
}