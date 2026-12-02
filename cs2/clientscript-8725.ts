//
function script8725(int0: number, int1: number): [number, number, number, number, number, number] {
    var int2 = 0;
    var int3 = 0;
    var int4 = 0;
    var int5 = 0;
    var int6 = 0;
    var int7 = 0;
    var int8 = 0;
    [int2, int3, int4, int5, int6, int7, int8, int8, int8, int8, int8] = script8701(int0, int1);
    if (((int0 == 8) && (varclient_3477 == false))) {
        switch (varclient_8372) {
            case 15:
            case 16:
            case 17: {
                switch (int1) {
                    case 1003: {
                        script21742();
                        if (BRANCH_EQUALS(1)) {
                            [int2, int3, int4, int5, int6, int7, int8, int8, int8, int8, int8] = script8701(varclient_8372, int1);
                        };
                        break;
                    }
                    case 1032:
                    case 1033:
                    case 1034:
                    case 1035: {
                        script21742();
                        if (BRANCH_EQUALS(1)) {
                            [int2, int3, int4, int5, int6, int7, int8, int8, int8, int8, int8] = script8701(varclient_8372, int1);
                        } else if (((int2 == 2048) && (int3 == 4095))) {
                            [int2, int3, int4, int5, int6, int7, int8, int8, int8, int8, int8] = script8701(varclient_8372, int1);
                        };
                        break;
                    }
                };
                break;
            }
        };
    };
    return [int2, int3, int4, int5, int6, int7];
}