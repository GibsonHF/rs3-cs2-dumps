//
function script17429(int0: number, int1: number): number {
    if ((int0 == -1)) {
        stack(0);
        stack(0);
        stack(0);
        return 0;
    };
    var int1 = 0;
    var int2 = 0;
    var int3 = 0;
    var int4 = 0;
    var int5 = 0;
    var int6 = DB_GETFIELDCOUNT(int0, 1605776);
    var int7 = 0;
    var int8 = 0;
    var int9 = -1;
    while ((int5 < int6)) {
        [int7, int8, int8, int8, int8, int8, int8, int9] = dbrow_getfield(int0, 1605776, int5);
        if (((int9 != 7847) && (int9 != 7848))) {
            stack(int9);
            script6769();
            if (BRANCH_EQUALS(1)) {
                switch (int7) {
                    case 0: {
                        break;
                    }
                    case 1: {
                        int2 = (int2 + 1);
                        stack(int9);
                        script19644();
                        if (BRANCH_EQUALS(1)) {
                            int1 = (int1 + 1);
                        };
                        break;
                    }
                    case 2: {
                        int4 = (int4 + 1);
                        stack(int9);
                        script19644();
                        if (BRANCH_EQUALS(1)) {
                            int3 = (int3 + 1);
                        };
                        break;
                    }
                    default: {
                        unk11016(`${inttostring(int7, 10)} not handled for node index ${inttostring(int5, 10)} in tier ${dbrow_getfield(int0, 1605648, 0)}`);
                        break;
                    }
                };
            };
        };
        int5 = (int5 + 1);
    };
    stack(int1);
    stack(int2);
    stack(int3);
    return int4;
}