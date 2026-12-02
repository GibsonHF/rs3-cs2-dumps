//
function script15646(): number {
    if ((int0 == -1 as dbrow)) {
        stack(0);
        return 0;
    };
    var int1 = DB_GETFIELDCOUNT(int0, 1609872);
    var int2 = 0;
    var int3 = 0;
    var int4 = -1;
    while ((int2 < int1)) {
        int4 = dbrow_getfield(int0, 1609876, int2);
        stack(int4);
        script6769();
        if (BRANCH_EQUALS(1)) {
            stack(int4);
            script19644();
            if (BRANCH_EQUALS(1)) {
                int3 = (int3 + 1);
            };
        };
        int2 = (int2 + 1);
    };
    stack(int3);
    return int1;
}