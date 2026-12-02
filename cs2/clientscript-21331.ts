//
function script21331(): void {
    if ((int0 == -1)) {
        stack(0);
        return;
    };
    var int1 = dbrow_getfield(int0, 1614256, 0);
    if ((int1 > 0)) {
        stack(1);
        return;
    };
    if ((int1 == 0)) {
        stack(0);
        return;
    };
    var int2 = dbrow_getfield(int0, 1614144, 0);
    var int3 = dbrow_getfield(int0, 1614160, 0);
    var int4 = 5;
    if (((int2 != -1) && (enum_hasoutput(17, 5472 as cs2enum, int2) == 1))) {
        if ((enum_hasoutput(17, 10327 as cs2enum, int2) == 1)) {
            int4 = 1;
        } else if ((((int2 == 27) || (int2 == 28)) || (int2 == 22))) {
            int4 = 20;
        };
        if ((int3 > int4)) {
            stack(1);
            return;
        };
    };
    var int5 = dbrow_getfield(int0, 1613984, 0);
    if (((int5 != -1 as quest) && (QUEST_GETMEMBERS(int5) == true))) {
        stack(1);
        return;
    };
    var int6 = dbrow_getfield(int0, 1613968, 0);
    if (((int6 != -1 as achievement) && (ACHIEVEMENT_GETMEMBERS(int6) == true))) {
        stack(1);
        return;
    };
    var int7 = dbrow_getfield(int0, 1614000, 0);
    if (((int7 != -1) && (struct_getparam(int7, 6415) == 2))) {
        stack(1);
        return;
    };
    stack(int0);
    script19645();
    var int8 = [];
    var int9 = -1;
    var int10 = 0;
    var int11 = 0;
    if ((int8 != -1)) {
        int10 = DB_GETFIELDCOUNT(int8, 1609872);
        while ((int11 < int10)) {
            int9 = dbrow_getfield(int8, 1609876, int11);
            stack(int9);
            script6769();
            if (BRANCH_EQUALS(1)) {
                stack(int9);
                script21331();
                if (BRANCH_EQUALS(1)) {
                    stack(1);
                    return;
                };
            };
            int11 = (int11 + 1);
        };
    };
    stack(0);
    return;
}