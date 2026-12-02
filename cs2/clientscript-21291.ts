//
function script21291(): void {
    var int2 = 0;
    var int3 = 0;
    var int4 = DB_GETFIELDCOUNT(int0, 1605776);
    var int5 = 0;
    var int6 = 0;
    var int7 = -1;
    while ((int2 < int4)) {
        [int5, int6, int6, int6, int6, int6, int6, int7] = dbrow_getfield(int0, 1605776, int2);
        if (((int5 != 0) && (dbrow_getfield(int7, 1613824, 0) >= 0))) {
            stack(int7);
            script6769();
            if (BRANCH_EQUALS(1)) {
                if ((int3 == int1)) {
                    stack(int3);
                    return;
                };
                int3 = (int3 + 1);
            };
        };
        int2 = (int2 + 1);
    };
    stack(0);
    return;
}