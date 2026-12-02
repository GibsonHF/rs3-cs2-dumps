//
function script21287(): void {
    stack(int0);
    script3827();
    var int1 = [];
    var int2 = 0;
    var int3 = 0;
    var int4 = 0;
    var int5 = -1;
    if ((int1 == -1 as dbrow)) {
        stack(0);
        return;
    };
    int3 = DB_GETFIELDCOUNT(int1, 1609872);
    while ((int2 < int3)) {
        int5 = dbrow_getfield(int1, 1609876, int2);
        stack(int5);
        script6769();
        if (BRANCH_EQUALS(1)) {
            int4 = (int4 + 1);
        };
        int2 = (int2 + 1);
    };
    stack(int4);
    return;
}