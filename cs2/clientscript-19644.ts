//
function script19644(): void {
    var int1 = dbrow_getfield(int0, 1613968, 0);
    var int2 = dbrow_getfield(int0, 1614224, 0);
    var int3 = 0;
    var int4 = 0;
    [int3, int4] = dbrow_getfield(int0, 1614208, 0);
    if ((int1 != -1)) {
        if ((ACHIEVEMENT_REQSTATE(int1) == -2)) {
            stack(1);
            return;
        };
        stack(0);
        return;
    };
    var int5 = dbrow_getfield(int0, 1613984, 0);
    if ((int5 != -1)) {
        if ((script2193(int5) == 2)) {
            stack(1);
            return;
        };
        stack(0);
        return;
    };
    var int6 = dbrow_getfield(int0, 1613952, 0);
    if ((int6 != -1)) {
        switch (DB_GETROWTABLE(int6)) {
            case 393: {
                stack(int6);
                stack(script15967());
                return;
            }
        };
        script12478(`Content system defined on node ${inttostring(dbrow_getfield(int0, 1613824, 0), 10)} is not handled.`);
    };
    if ((int2 >= 0)) {
        stack(int2);
        script12411();
        return;
    };
    script12412(int0);
    if (BRANCH_EQUALS(1)) {
        stack(1);
        return;
    };
    var int7 = dbrow_getfield(int0, 1614080, 0);
    if (((int7 != -1) && (WORLDMAP_GETDISPLAYCOORD(int7) >= dbrow_getfield(int0, 1614096, 0)))) {
        stack(1);
        return;
    };
    var int8 = dbrow_getfield(int0, 1614144, 0);
    if (((int8 != -1) && (STAT_BASE_ACTUAL(int8) >= dbrow_getfield(int0, 1614160, 0)))) {
        stack(1);
        return;
    };
    var int9 = dbrow_getfield(int0, 1614176, 0);
    if (((int9 > 0) && (script12432() >= int9))) {
        stack(1);
        return;
    };
    var int10 = dbrow_getfield(int0, 1614192, 0);
    if (((int10 > 0) && (script13952() >= int10))) {
        stack(1);
        return;
    };
    if (((int3 > 0) && (int4 > 0))) {
        stack(int4);
        if ((script13953() >= int3)) {
            stack(1);
            return;
        };
    };
    stack(0);
    return;
}