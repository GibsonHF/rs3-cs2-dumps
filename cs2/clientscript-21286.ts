//
function script21286(): void {
    stack(int0);
    script3827();
    var int1 = [];
    var int2 = script8229(12, int0);
    var int3 = -1;
    var int4 = 0;
    var int5 = 0;
    var int6 = 0;
    var int7 = -1;
    var int8 = -1;
    stack(int0);
    script21287();
    var int9 = [];
    if (((int1 == -1) || (int9 <= 0))) {
        stack(0);
        return;
    };
    if ((int2 > -1)) {
        stack(int2);
        script21279();
        int3 = [];
    };
    if (((int3 >= 0) && (int3 < int9))) {
        stack(int3);
        return;
    };
    int5 = DB_GETFIELDCOUNT(int1, 1609872);
    while ((int4 < int5)) {
        int8 = dbrow_getfield(int1, 1609876, int4);
        stack(int8);
        script6769();
        if (BRANCH_EQUALS(1)) {
            if ((int7 < 0)) {
                stack(int8);
                script19644();
                if (BRANCH_EQUALS(0)) {
                    int7 = int6;
                };
            };
            int6 = (int6 + 1);
        };
        int4 = (int4 + 1);
    };
    if ((int7 >= 0)) {
        stack(int7);
        return;
    };
    stack(0);
    return;
}