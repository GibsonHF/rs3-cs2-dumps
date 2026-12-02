//
function script10092(int0: number): void {
    var string0 = dbrow_getfield(int0, 1613840, 0);
    if ((STRING_LENGTH(string0) > 0)) {
        stack(string0);
        return;
    };
    var int1 = dbrow_getfield(int0, 1613984, 0);
    if ((int1 != -1)) {
        stack(script2103(int1));
        return;
    };
    var int2 = dbrow_getfield(int0, 1613968, 0);
    if ((int2 != -1)) {
        stack(ACHIEVEMENT_GETNAME(int2));
        return;
    };
    if ((int0 == 7847)) {
        stack("Tier Completion");
        return;
    };
    stack("");
    return;
}