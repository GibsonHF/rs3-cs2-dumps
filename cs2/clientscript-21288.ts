//
function script21288(): void {
    var int1 = 0;
    var int2 = DB_GETFIELDCOUNT(int0, 1605776);
    var int3 = 0;
    var int4 = 0;
    var int5 = -1;
    var int6 = 0;
    while ((int1 < int2)) {
        [int3, int4, int4, int4, int4, int4, int4, int5] = dbrow_getfield(int0, 1605776, int1);
        if (((int3 != 0) && (dbrow_getfield(int5, 1613824, 0) >= 0))) {
            stack(int5);
            script6769();
            if (BRANCH_EQUALS(1)) {
                int6 = (int6 + 1);
            };
        };
        int1 = (int1 + 1);
    };
    stack(int6);
    return;
}