//
function script21330(): void {
    stack(int0);
    script6769();
    if (BRANCH_EQUALS(0)) {
        stack("null");
        return;
    };
    var int1 = dbrow_getfield(int0, 1613968, 0);
    if ((int1 != -1)) {
        stack(script19862(int1));
        return;
    };
    var int2 = dbrow_getfield(int0, 1613984, 0);
    if ((int2 != -1)) {
        stack(script2134(int2, "", ""));
        return;
    };
    stack("");
    return;
}