//
function script15414(): void {
    stack(int0);
    script6769();
    if (BRANCH_EQUALS(0 as dbrow)) {
        stack(-1);
        stack(0);
        return;
    };
    var int1 = dbrow_getfield(int0, 1613952, 0);
    var int2 = dbrow_getfield(int0, 1614080, 0);
    var int3 = dbrow_getfield(int0, 1614144, 0);
    var int4 = dbrow_getfield(int0, 1613968, 0);
    var int5 = dbrow_getfield(int0, 1614224, 0);
    var int6 = DB_GETFIELDCOUNT(int0, 1614128);
    var int7 = 0;
    var int8 = 0;
    [int7, int8] = dbrow_getfield(int0, 1614208, 0);
    var int9 = 0;
    var int10 = 0;
    if ((int1 != -1)) {
        switch (DB_GETROWTABLE(int1)) {
            case 393: {
                stack(int1);
                stack(script15646());
                return;
            }
        };
        script12478(`Missing node plug-in for node ${inttostring(dbrow_getfield(int0, 1613824, 0), 10)}`);
    };
    if ((int5 >= 0)) {
        stack(int5);
        script12411();
        if (BRANCH_EQUALS(1)) {
            stack(1);
            stack(1);
            return;
        };
        stack(0);
        stack(1);
        return;
    };
    if ((int6 > 0)) {
        script12412(int0);
        if (BRANCH_EQUALS(1)) {
            stack(1);
            stack(1);
            return;
        };
        stack(0);
        stack(1);
        return;
    };
    if ((int2 != -1)) {
        int10 = dbrow_getfield(int0, 1614096, 0);
        if ((int10 <= 0)) {
            stack(-1);
            stack(0);
            return;
        };
        stack(MIN(WORLDMAP_GETDISPLAYCOORD(int2), int10));
        stack(int10);
        return;
    };
    if ((int3 != -1)) {
        int10 = dbrow_getfield(int0, 1614160, 0);
        if ((int10 <= 0)) {
            stack(-1);
            stack(0);
            return;
        };
        stack(MIN(STAT_BASE_ACTUAL(int3), int10));
        stack(int10);
        return;
    };
    if (((int7 > 0) && (int8 > 0))) {
        stack(int8);
        stack(MIN(script13953(), int7));
        stack(int7);
        return;
    };
    int10 = dbrow_getfield(int0, 1614176, 0);
    if ((int10 > 0)) {
        stack(MIN(script12432(), int10));
        stack(int10);
        return;
    };
    int10 = dbrow_getfield(int0, 1614192, 0);
    if ((int10 > 0)) {
        stack(MIN(script13952(), int10));
        stack(int10);
        return;
    };
    if ((int4 != -1)) {
        [int9, int10] = script15322(int4);
        if ((int10 > 0)) {
            stack(MIN(int9, int10));
            stack(int10);
            return;
        };
    };
    stack(-1);
    stack(0);
    return;
}