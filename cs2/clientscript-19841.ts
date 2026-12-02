//
function script19841(int0: number): string {
    if (((int0 == -1) || (int1 == -1))) {
        return 0;
    };
    var int2 = DB_GETFIELDCOUNT(int0, 1609872);
    var int3 = 0;
    var int4 = -1;
    while ((int3 < int2)) {
        int4 = dbrow_getfield(int0, 1609876, int3);
        stack(int4);
        script6769();
        if ((BRANCH_EQUALS(1) && (int4 == int1))) {
            return int3;
        };
        int3 = (int3 + 1);
    };
    return 0;
}