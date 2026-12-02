//
function script20033(): void {
    if (((int0 == -1 as dbrow) || (int1 == -1))) {
        stack(255);
        return;
    };
    var int2 = DB_GETFIELDCOUNT(int0, 1605776);
    var int3 = 0;
    var int4 = -1;
    while ((int3 < int2)) {
        int4 = dbrow_getfield(int0, 1605784, int3);
        stack(int4);
        script6769();
        if ((BRANCH_EQUALS(1) && (int4 == int1))) {
            stack(int3);
            return;
        };
        int3 = (int3 + 1);
    };
    stack(255);
    return;
}