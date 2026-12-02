//
function script8175(int0: number, int1: number, int2: number): [number, number] {
    var int3 = 0;
    var int4 = 0;
    var int5 = 0;
    var int6 = 0;
    var int7 = 0;
    var int8 = 1;
    var int9 = 0;
    var int10 = 2147483647;
    var int11 = 2147483647;
    var int12 = 0;
    var int13 = 0;
    switch (int0) {
        case 1053: {
            int8 = 4;
            break;
        }
        case 1056: {
            int9 = 1;
            int8 = 2;
            break;
        }
    };
    while ((int9 <= 1)) {
        while ((int7 <= int8)) {
            [int3, int4] = script8141(int0, int7, int9);
            int5 = MAX((int3 - int1), (int1 - int3));
            int6 = MAX((int4 - int2), (int2 - int4));
            if ((int1 != -1)) {
                if ((int5 <= int10)) {
                    if (((int10 == 2147483647) || (int3 <= int1))) {
                        if ((int2 != -1)) {
                            if ((int6 <= int11)) {
                                if (((int11 == 2147483647) || (int4 <= int2))) {
                                    int10 = int5;
                                    int11 = int6;
                                    int12 = int7;
                                    int13 = int9;
                                };
                            };
                        } else {
                            int10 = int5;
                            int12 = int7;
                            int13 = int9;
                        };
                    };
                };
            } else if ((int6 <= int11)) {
                if (((int11 == 2147483647) || (int4 <= int2))) {
                    int11 = int6;
                    int12 = int7;
                    int13 = int9;
                };
            };
            int7 = (int7 + 1);
        };
        int7 = 0;
        int9 = (int9 + 1);
    };
    return [int12, int13];
}