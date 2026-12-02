//
function script15967(): number {
    if ((int0 == -1 as dbrow)) {
        return 0;
    };
    var int1 = DB_GETFIELDCOUNT(int0, 1609872);
    var int2 = 0;
    var int3 = -1;
    while ((int2 < int1)) {
        int3 = dbrow_getfield(int0, 1609876, int2);
        stack(int3);
        script6769();
        if (BRANCH_EQUALS(1)) {
            stack(int3);
            script19644();
            if (BRANCH_EQUALS(0)) {
                return 0;
            };
        };
        int2 = (int2 + 1);
    };
    return 1;
}