//
function script16332(): void {
    if ((int0 == -1 as dbrow)) {
        stack(0);
        stack(-1);
        return;
    };
    var int1 = DB_GETFIELDCOUNT(int0, 1609872);
    var int2 = 0;
    var int3 = 0;
    var int4 = 1;
    var int5 = -1;
    while ((int2 < int1)) {
        int5 = dbrow_getfield(int0, 1609876, int2);
        stack(int5);
        script6769();
        if (BRANCH_EQUALS(1)) {
            stack(int5);
            script19644();
            if (BRANCH_EQUALS(1)) {
                int3 = (int3 + 1);
            } else {
                int4 = 0;
            };
        };
        int2 = (int2 + 1);
    };
    if ((int1 <= 0)) {
        stack(int4);
        stack(-1);
        return;
    };
    stack(int4);
    stack(SCALE(int3, int1, 100));
    return;
}