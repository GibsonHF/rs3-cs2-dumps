//
function script21322(): void {
    if ((int0 == -1 as dbrow)) {
        stack(-1);
        stack(-1);
        return;
    };
    var int1 = -1;
    var int2 = -1;
    var int3 = 0;
    var int4 = DB_GETFIELDCOUNT(int0, 1605776);
    while ((int3 < int4)) {
        int2 = dbrow_getfield(int0, 1605784, int3);
        stack(int2);
        script6769();
        if (BRANCH_EQUALS(1)) {
            if ((int1 == -1)) {
                int1 = int2;
            };
            stack(int2);
            script19644();
            if (BRANCH_EQUALS(0)) {
                script10676(int2);
                return;
            };
        };
        int3 = (int3 + 1);
    };
    script10676(int1);
    return;
}