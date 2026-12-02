//
function script21283(): void {
    stack(int0);
    script3827();
    var int1 = [];
    stack(int0);
    script21286();
    var int2 = [];
    var int3 = 0;
    var int4 = 0;
    var int5 = 0;
    var int6 = -1;
    if ((int1 == -1)) {
        stack(-1);
        return;
    };
    int5 = DB_GETFIELDCOUNT(int1, 1609872);
    while ((int3 < int5)) {
        int6 = dbrow_getfield(int1, 1609876, int3);
        stack(int6);
        script6769();
        if (BRANCH_EQUALS(1)) {
            if ((int4 == int2)) {
                stack(int6);
                return;
            };
            int4 = (int4 + 1);
        };
        int3 = (int3 + 1);
    };
    stack(-1);
    return;
}