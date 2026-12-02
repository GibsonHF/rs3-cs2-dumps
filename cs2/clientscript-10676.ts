//
function script10676(int0: number): void {
    stack(int0);
    script6769();
    if (BRANCH_EQUALS(0)) {
        stack(-1);
        stack(-1);
        return;
    };
    var int1 = dbrow_getfield(int0, 1613920, 0);
    if ((int1 != -1)) {
        stack(-1);
        stack(int1);
        return;
    };
    var int2 = dbrow_getfield(int0, 1614144, 0);
    if ((int2 != -1 as stat)) {
        stack(enum_getvalue(17, 23, 14110 as cs2enum, int2));
        stack(-1);
        return;
    };
    var int3 = dbrow_getfield(int0, 1613904, 0);
    if ((int3 != -1)) {
        stack(int3);
        stack(-1);
        return;
    };
    var int4 = dbrow_getfield(int0, 1613968, 0);
    if ((int4 != -1 as achievement)) {
        stack(ACHIEVEMENT_SPRITE(int4));
        stack(-1);
        return;
    };
    var int5 = dbrow_getfield(int0, 1613984, 0);
    if ((int5 != -1)) {
        stack(script2107(int5));
        stack(-1);
        return;
    };
    stack(-1);
    stack(-1);
    return;
}