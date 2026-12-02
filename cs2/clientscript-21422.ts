//
function script21422(): void {
    var int2 = 0;
    var int3 = 0;
    var int4 = -1 as dbrow;
    var int5 = -1 as dbrow;
    var int6 = -1 as dbrow;
    var int7 = 0;
    var int8 = 0;
    var int9 = 0;
    var int10 = 0;
    var int11 = 0;
    var int12 = 0;
    var int13 = 0;
    var int14 = -1;
    var int15 = -1;
    var int16 = DB_GETFIELDCOUNT(int0, 1605792);
    while ((int9 < int16)) {
        int14 = dbrow_getfield(int0, 1605792, int9);
        if ((int14 != -1)) {
            if ((int12 == int1)) {
                stack(int14);
                return;
            };
            int12 = (int12 + 1);
        };
        int9 = (int9 + 1);
    };
    while ((int2 < DB_GETFIELDCOUNT(int0, 1605776))) {
        int3 = dbrow_getfield(int0, 1605777, int2);
        int4 = dbrow_getfield(int0, 1605784, int2);
        if ((int3 != 0)) {
            stack(int4);
            script6769();
            if (BRANCH_EQUALS(1 as dbrow)) {
                stack(int4);
                script19645();
                int5 = [];
                int13 = 0;
                switch (int5) {
                    case 20818:
                    case 20854:
                    case 20909:
                    case 21001:
                    case 21069:
                    case 21130:
                    case 21209:
                    case 20620: {
                        int13 = 1;
                        break;
                    }
                };
                int7 = 0;
                int8 = 1;
                if ((int5 != -1 as dbrow)) {
                    int8 = (int8 + DB_GETFIELDCOUNT(int5, 1609872));
                };
                while ((int7 < int8)) {
                    int6 = int4;
                    if ((int7 > 0)) {
                        int6 = dbrow_getfield(int5, 1609876, (int7 - 1));
                    };
                    stack(int6);
                    script6769();
                    if (BRANCH_EQUALS(1 as dbrow)) {
                        int10 = DB_GETFIELDCOUNT(int6, 1614304);
                        int11 = 0;
                        int15 = -1;
                        if (((int13 == 1) && (int7 > 0))) {
                            int11 = DB_GETFIELDCOUNT(int6, 1614128);
                            if ((int11 == 0)) {
                                int15 = dbrow_getfield(int6, 1613920, 0);
                                if ((int15 != -1)) {
                                    int11 = 1;
                                };
                            };
                        };
                        int9 = 0;
                        while ((int9 < (int10 + int11))) {
                            int14 = -1;
                            if ((int9 < int10)) {
                                int14 = dbrow_getfield(int6, 1614305, int9);
                            } else if ((int15 != -1)) {
                                int14 = int15;
                            } else {
                                int14 = dbrow_getfield(int6, 1614128, (int9 - int10));
                            };
                            if ((int14 != -1)) {
                                if ((int12 == int1)) {
                                    stack(int14);
                                    return;
                                };
                                int12 = (int12 + 1);
                            };
                            int9 = (int9 + 1);
                        };
                    };
                    int7 = (int7 + 1);
                };
            };
        };
        int2 = (int2 + 1);
    };
    stack(-1);
    return;
}