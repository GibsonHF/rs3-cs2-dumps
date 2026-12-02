//
function script12411(): void {
    var int1 = 0;
    var int2 = -1;
    var int3 = 0;
    var int4 = 0;
    var int5 = 0;
    var int6 = -1;
    var int7 = -1;
    var int8 = -1;
    while ((int1 <= 12)) {
        stack(974848);
        stack(int1);
        DB_FIND(0);
        int2 = dbrow_findnext();
        if ((int2 != -1)) {
            int3 = dbrow_getfield(int2, 974880, 0);
            int4 = (int0 - int3);
            int5 = DB_GETFIELDCOUNT(int2, 974896);
            if (((int4 >= 0) && (int4 < int5))) {
                [int6, int7, int8] = dbrow_getfield(int2, 974896, int4);
                if (((int6 != -1) && (ACHIEVEMENT_REQSTATE(int6) == -2))) {
                    stack(1);
                    return;
                };
            };
        };
        int1 = (int1 + 1);
    };
    stack(0);
    return;
}