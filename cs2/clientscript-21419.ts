//
function script21419(): void {
    var int2 = 0;
    var int3 = 0;
    var int4 = 0;
    var int5 = -1;
    var int6 = 0;
    var int7 = 0;
    var int8 = 0;
    var int9 = 0;
    var int10 = 0;
    var int11 = -1;
    var int12 = 0;
    var int13 = 0;
    var int14 = -1;
    var int15 = 0;
    var int16 = 0;
    var int17 = -1;
    if ((int0 == 6388 as dbrow)) {
        switch (int1) {
            case 0: {
                int17 = 13452;
                break;
            }
            case 1: {
                int17 = 13340;
                break;
            }
            case 2: {
                int17 = 13451;
                break;
            }
        };
        if ((int17 == -1)) {
            stack(-1);
            return;
        };
        while ((int2 < DB_GETFIELDCOUNT(int0, 1605776))) {
            int6 = dbrow_getfield(int0, 1605777, int2);
            int5 = dbrow_getfield(int0, 1605784, int2);
            if (((int6 != 0) && (int5 == int17))) {
                stack(int5);
                script6769();
                if (BRANCH_EQUALS(1)) {
                    stack(int2);
                    return;
                };
            };
            int2 = (int2 + 1);
        };
        stack(-1);
        return;
    };
    while ((int2 < DB_GETFIELDCOUNT(int0, 1605776))) {
        int6 = dbrow_getfield(int0, 1605777, int2);
        int5 = dbrow_getfield(int0, 1605784, int2);
        if (((int6 == 2) && (int5 == 7847))) {
            int8 = dbrow_getfield(int0, 1605778, int2);
        };
        int2 = (int2 + 1);
    };
    int2 = 0;
    while ((int2 < DB_GETFIELDCOUNT(int0, 1605776))) {
        int6 = dbrow_getfield(int0, 1605777, int2);
        int5 = dbrow_getfield(int0, 1605784, int2);
        if (((int6 == 2) && (int5 != 7847))) {
            stack(int5);
            script6769();
            if (BRANCH_EQUALS(1)) {
                int15 = (int15 + 1);
                int9 = dbrow_getfield(int0, 1605778, int2);
                int10 = dbrow_getfield(int0, 1605779, int2);
                if (((int11 == -1) || (int10 > int12))) {
                    int11 = int2;
                    int14 = int5;
                    int12 = int10;
                    int13 = ABS((int9 - int8));
                } else if (((int10 == int12) && (ABS((int9 - int8)) < int13))) {
                    int11 = int2;
                    int14 = int5;
                    int12 = int10;
                    int13 = ABS((int9 - int8));
                };
            };
        };
        int2 = (int2 + 1);
    };
    if (((int11 == -1) || (int1 < 0))) {
        stack(-1);
        return;
    };
    int16 = MIN(2, (int15 - 1));
    if ((int1 == int16)) {
        stack(int11);
        return;
    };
    if ((int1 > int16)) {
        stack(-1);
        return;
    };
    while ((int4 < 2)) {
        int2 = 0;
        while ((int2 < DB_GETFIELDCOUNT(int0, 1605776))) {
            int6 = dbrow_getfield(int0, 1605777, int2);
            int5 = dbrow_getfield(int0, 1605784, int2);
            if ((((int6 == 2) && (int5 != 7847)) && (int5 != int14))) {
                stack(int5);
                script6769();
                if (BRANCH_EQUALS(1)) {
                    stack(int5);
                    script19644();
                    int7 = [];
                    if ((int4 == 0)) {
                        if ((int7 == 0)) {
                            if ((int3 == int1)) {
                                stack(int2);
                                return;
                            };
                            int3 = (int3 + 1);
                        } else if (((int4 == 1) && (int7 == 1))) {
                            if ((int3 == int1)) {
                                stack(int2);
                                return;
                            };
                            int3 = (int3 + 1);
                        };
                    } else if (((int4 == 1) && (int7 == 1))) {
                        if ((int3 == int1)) {
                            stack(int2);
                            return;
                        };
                        int3 = (int3 + 1);
                    };
                };
            };
            int2 = (int2 + 1);
        };
        int4 = (int4 + 1);
    };
    stack(-1);
    return;
}