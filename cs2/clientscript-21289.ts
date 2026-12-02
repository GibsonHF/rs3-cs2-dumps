//
function script21289(): void {
    var int2 = script8229(11, int1);
    if ((int2 == -1)) {
        stack(-1);
        return;
    };
    stack(int2);
    script21281();
    var int3 = [];
    var int4 = DB_GETFIELDCOUNT(int0, 1605776);
    if (((int3 < 0) || (int3 >= int4))) {
        int3 = -1;
    };
    var int5 = 0;
    var int6 = 0;
    var int7 = -1;
    var int8 = -1;
    var int9 = 0;
    var int10 = 0;
    while ((int9 < int4)) {
        [int5, int6, int6, int6, int6, int6, int6, int7] = dbrow_getfield(int0, 1605776, int9);
        int7 = dbrow_getfield(int0, 1605784, int9);
        if (((int5 != 0) && (dbrow_getfield(int7, 1613824, 0) >= 0))) {
            stack(int7);
            script6769();
            if (BRANCH_EQUALS(1)) {
                if (((int3 == -1) || (int3 == int10))) {
                    stack(dbrow_getfield(int7, 1613824, 0));
                    return;
                };
                int10 = (int10 + 1);
                stack(int7);
                script19644();
                if (BRANCH_EQUALS(0)) {
                    int8 = dbrow_getfield(int7, 1613824, 0);
                };
            };
        };
        int9 = (int9 + 1);
    };
    stack(int8);
    return;
}